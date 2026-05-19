import { useState, useEffect, useCallback, useRef } from "react";
import toast from "react-hot-toast";
import { useSWRConfig } from "swr";
import { usePostPreview } from "./usePostPreview";
import {
  createPost,
  ApiError,
  type CreatePostPayload,
  type MediaItem,
  type PostItem,
  type PostSettings,
} from "@/lib/api";
import { updatePost } from "@/services/posts";
import { buildTikTokPayload, publishTikTokPost } from "@/services/tiktok";
import type { UpdatePostPayload } from "@/types/posts";
import {
  validatePublishPost,
  MAX_CAPTION_LENGTH,
  type ValidationErrors,
} from "@/lib/validation/publishPost";
import {
  EMPTY_ACCOUNT_SCHEDULE,
  getDefaultScheduledAt,
  type AccountScheduleSettings,
  type ScheduleMode,
  type TikTokSettings,
} from "@/types/publish";

interface UsePostFormOptions {
  initialCaption?: string;
  initialMedia?: MediaItem[];
  editGroupId?: string | null;
  initialSelectedAccounts?: Record<string, Set<string>>;
  onSyncDraft?: (caption: string, uploadedMedia: MediaItem[]) => void;
  onSuccess?: () => void;
  onDraftSaved?: () => void;
}

type PostTimingType = "now" | "schedule";

interface PreparedPost {
  type: PostTimingType;
  date: string;
  post: PostItem;
}

const DOC_PATH_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;

function buildPostValue(caption: string, uploadedMedia: MediaItem[]) {
  const hasDocument = uploadedMedia.some(
    (m) => m.type === "document" || DOC_PATH_RE.test(m.path),
  );
  if (hasDocument) {
    return [
      {
        content: caption,
        media: uploadedMedia.map((m) => ({
          type:
            m.type === "document" || DOC_PATH_RE.test(m.path)
              ? "document"
              : "image",
          path: m.path,
        })),
      },
    ];
  }
  return [{ content: caption, image: uploadedMedia }];
}

function buildCreatePostPayloads(
  preparedPosts: PreparedPost[],
  publishNowDate: string,
): CreatePostPayload[] {
  const payloads: CreatePostPayload[] = [];

  const nowPosts = preparedPosts.filter(({ type }) => type === "now");
  if (nowPosts.length > 0) {
    payloads.push({
      type: "now",
      shortLink: false,
      date: publishNowDate,
      tags: [],
      posts: nowPosts.map(({ post }) => post),
    });
  }

  const scheduledByDate = new Map<string, PostItem[]>();
  for (const { date, post } of preparedPosts.filter(
    ({ type }) => type === "schedule",
  )) {
    const group = scheduledByDate.get(date) ?? [];
    group.push(post);
    scheduledByDate.set(date, group);
  }

  for (const [date, posts] of scheduledByDate) {
    payloads.push({
      type: "schedule",
      shortLink: false,
      date,
      tags: [],
      posts,
    });
  }

  return payloads;
}

export function usePostForm({
  initialCaption = "",
  initialMedia = [],
  editGroupId = null,
  initialSelectedAccounts,
  onSyncDraft,
  onSuccess,
  onDraftSaved,
}: UsePostFormOptions = {}) {
  const [caption, setCaption] = useState(initialCaption);
  const [selectedAccounts, setSelectedAccounts] = useState<
    Record<string, Set<string>>
  >(initialSelectedAccounts ?? {});
  const [accountScheduleSettings, setAccountScheduleSettings] =
    useState<AccountScheduleSettings>(() => {
      if (!initialSelectedAccounts) return {};
      const settings: AccountScheduleSettings = {};
      for (const accountIds of Object.values(initialSelectedAccounts)) {
        for (const accountId of accountIds) {
          settings[accountId] = EMPTY_ACCOUNT_SCHEDULE;
        }
      }
      return settings;
    });
  const [uploadedMedia, setUploadedMedia] = useState<MediaItem[]>(initialMedia);
  const [isMediaUploading, setIsMediaUploading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [mediaKey, setMediaKey] = useState(0);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {},
  );

  const hasVisibleValidationErrors = Boolean(
    validationErrors.caption || validationErrors.media,
  );
  const isCaptionLimitReached = caption.length >= MAX_CAPTION_LENGTH;

  const { platforms, firstUsername, extraCount, boardByAccountId, previewAccounts } =
    usePostPreview(selectedAccounts);
  const { mutate: globalMutate } = useSWRConfig();

  const syncDraftRef = useRef(onSyncDraft);
  syncDraftRef.current = onSyncDraft;

  const captionRef = useRef(caption);
  captionRef.current = caption;
  const uploadedMediaRef = useRef(uploadedMedia);
  uploadedMediaRef.current = uploadedMedia;

  useEffect(() => {
    syncDraftRef.current?.(caption, uploadedMedia);
  }, [caption, uploadedMedia]);

  useEffect(() => {
    if (!hasVisibleValidationErrors) return;

    const result = validatePublishPost({
      caption,
      uploadedMedia,
      selectedAccounts,
      accountScheduleSettings,
      isMediaUploading,
    });

    setValidationErrors(result.ok ? {} : (result.errors ?? {}));
  }, [
    caption,
    uploadedMedia,
    selectedAccounts,
    accountScheduleSettings,
    isMediaUploading,
    hasVisibleValidationErrors,
  ]);

  const toggleAccount = useCallback((platformId: string, accountId: string) => {
    setAccountScheduleSettings((prev) =>
      prev[accountId] ? prev : { ...prev, [accountId]: EMPTY_ACCOUNT_SCHEDULE },
    );

    setSelectedAccounts((prev) => {
      const current = new Set(prev[platformId] ?? []);
      current.has(accountId)
        ? current.delete(accountId)
        : current.add(accountId);

      if (current.size === 0) {
        const { [platformId]: _removed, ...rest } = prev;
        return rest;
      }

      return { ...prev, [platformId]: current };
    });
  }, []);

  const setAccountScheduleMode = useCallback(
    (_platformId: string, accountId: string, mode: ScheduleMode) => {
      setAccountScheduleSettings((prev) => {
        const current = prev[accountId] ?? EMPTY_ACCOUNT_SCHEDULE;

        if (mode === "schedule") {
          return {
            ...prev,
            [accountId]: {
              mode,
              scheduledAt: current.scheduledAt || getDefaultScheduledAt(),
            },
          };
        }

        return {
          ...prev,
          [accountId]: {
            mode: "now",
            scheduledAt: "",
          },
        };
      });
    },
    [],
  );

  const setAccountScheduledAt = useCallback(
    (_platformId: string, accountId: string, value: string) => {
      setAccountScheduleSettings((prev) => ({
        ...prev,
        [accountId]: {
          mode: "schedule",
          scheduledAt: value,
        },
      }));
    },
    [],
  );

  const buildSettings = (
    platformId: string,
    accountId: string,
  ): PostSettings => {
    const platformKey = platformId.toLowerCase();
    const settingsType = platformKey.split("-")[0];

    if (platformKey.includes("youtube")) {
      const firstLine =
        caption
          .replace(/<[^>]+>/g, "")
          .split("\n")
          .map((line) => line.trim())
          .find((line) => line.length > 0) ?? "";

      return {
        __type: settingsType,
        title: firstLine.slice(0, 100) || "My Video",
        type: "public" as const,
      };
    }

    if (platformKey.includes("pinterest")) {
      return {
        __type: settingsType,
        post_type: "post" as const,
        who_can_reply_post: "everyone" as const,
        board: boardByAccountId.get(accountId),
      };
    }

    return {
      __type: settingsType,
      post_type: "post" as const,
      who_can_reply_post: "everyone" as const,
    };
  };

  const handlePublish = async () => {
    const validation = validatePublishPost({
      caption,
      uploadedMedia,
      selectedAccounts,
      accountScheduleSettings,
      isMediaUploading,
    });

    if (!validation.ok) {
      setValidationErrors(validation.errors ?? {});
      toast.error(validation.toastMessage);
      return;
    }

    setValidationErrors({});

    const publishNowDate = new Date().toISOString();
    const preparedPosts: PreparedPost[] = [];

    for (const [platformId, accountIds] of Object.entries(selectedAccounts)) {
      for (const accountId of accountIds) {
        const scheduleSetting =
          accountScheduleSettings[accountId] ?? EMPTY_ACCOUNT_SCHEDULE;
        const type = scheduleSetting.mode === "schedule" ? "schedule" : "now";
        const date =
          type === "schedule" ? scheduleSetting.scheduledAt : publishNowDate;

        preparedPosts.push({
          type,
          date,
          post: {
            integration: { id: accountId },
            settings: editGroupId ? {} : buildSettings(platformId, accountId),
            value: buildPostValue(caption, uploadedMedia),
          },
        });
      }
    }

    try {
      setIsPublishing(true);

      if (editGroupId) {
        const firstScheduled = preparedPosts.find((p) => p.type === "schedule");
        const updatePayload: UpdatePostPayload = {
          type: firstScheduled ? "schedule" : "now",
          shortLink: false,
          date: firstScheduled ? firstScheduled.date : publishNowDate,
          tags: [],
          posts: preparedPosts.map((p) => p.post),
        };

        try {
          await updatePost(editGroupId, updatePayload);
          toast.success("Post updated successfully!");
        } catch (err) {
          const message = err instanceof ApiError ? err.message : "";
          const cleanMessage = message
            .replace(/^[\w.\[\]]+(?=\.[A-Z])\./, "")
            .replace(/:$/, "")
            .trim();
          toast.error(
            cleanMessage || "Failed to update post. Please try again.",
          );
          return;
        }
      } else {
        const payloads = buildCreatePostPayloads(preparedPosts, publishNowDate);
        const results = await Promise.allSettled(payloads.map(createPost));

        const failed = results.filter(
          (r): r is PromiseRejectedResult => r.status === "rejected",
        );
        const succeeded = results.length - failed.length;

        if (failed.length > 0 && succeeded === 0) {
          const err = failed[0].reason;
          const message = err instanceof ApiError ? err.message : "";
          const cleanMessage = message
            .replace(/^[\w.\[\]]+(?=\.[A-Z])\./, "")
            .replace(/:$/, "")
            .trim();
          toast.error(cleanMessage || "Failed to publish. Please try again.");
          return;
        }

        if (failed.length > 0) {
          toast.error(
            `${succeeded} post${succeeded > 1 ? "s" : ""} sent, ${failed.length} failed. Please retry the others.`,
          );
        } else {
          const selectedCount = Object.values(selectedAccounts).reduce(
            (sum, ids) => sum + ids.size,
            0,
          );
          const scheduledCount = Object.values(selectedAccounts).reduce(
            (sum, ids) =>
              sum +
              [...ids].filter(
                (id) => accountScheduleSettings[id]?.mode === "schedule",
              ).length,
            0,
          );

          if (scheduledCount > 0 && scheduledCount < selectedCount) {
            toast.success("Posts published and scheduled!");
          } else if (scheduledCount === selectedCount) {
            toast.success("Posts scheduled!");
          } else {
            toast.success("Posts published!");
          }
        }
      }

      globalMutate(
        (key) =>
          typeof key === "string" &&
          (key.startsWith("/overview") || key.startsWith("/posts")),
      );

      setCaption("");
      setUploadedMedia([]);
      setSelectedAccounts({});
      setAccountScheduleSettings({});
      setMediaKey((value) => value + 1);
      onSuccess?.();
    } finally {
      setIsPublishing(false);
    }
  };

  const handleSaveDraft = async () => {
    const accountIds = Object.values(selectedAccounts).flatMap((ids) => [...ids]);
    if (accountIds.length === 0) {
      toast.error("Select at least one account to save a draft.");
      return;
    }
    if (!caption.trim() && uploadedMedia.length === 0) {
      toast.error("Add a caption or media before saving as draft.");
      return;
    }

    const posts = Object.entries(selectedAccounts).flatMap(([platformId, accountIds]) =>
      [...accountIds].map((accountId) => ({
        integration: { id: accountId },
        settings: buildSettings(platformId, accountId),
        value: buildPostValue(caption, uploadedMedia),
      })),
    );

    try {
      setIsSavingDraft(true);

      if (editGroupId) {
        await updatePost(editGroupId, {
          type: "draft",
          shortLink: false,
          date: new Date().toISOString(),
          tags: [],
          posts,
        });
      } else {
        await createPost({
          type: "draft",
          shortLink: false,
          date: new Date().toISOString(),
          tags: [],
          posts,
        });
      }

      globalMutate(
        (key) => typeof key === "string" && (key.startsWith("/overview") || key.startsWith("/posts")),
      );

      toast.success("Draft saved successfully!");
      setCaption("");
      setUploadedMedia([]);
      setSelectedAccounts({});
      setAccountScheduleSettings({});
      setMediaKey((v) => v + 1);
      onDraftSaved?.();
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "";
      toast.error(message || "Failed to save draft. Please try again.");
    } finally {
      setIsSavingDraft(false);
    }
  };

  const clearForm = useCallback(() => {
    setCaption("");
    setUploadedMedia([]);
    setMediaKey((value) => value + 1);
    setValidationErrors({});
  }, []);

  const handleCaptionChange = useCallback((value: string) => {
    setCaption(value);
    if (value.trim() || uploadedMediaRef.current.length > 0)
      setValidationErrors({});
  }, []);

  const handleMediaChange = useCallback((media: MediaItem[]) => {
    setUploadedMedia(media);
    if (media.length > 0 || captionRef.current.trim()) setValidationErrors({});
  }, []);

  const handleTikTokPublish = async (tikTokSettings: TikTokSettings) => {
    const validation = validatePublishPost({
      caption,
      uploadedMedia,
      selectedAccounts,
      accountScheduleSettings,
      isMediaUploading,
    });

    if (!validation.ok) {
      setValidationErrors(validation.errors ?? {});
      toast.error(validation.toastMessage);
      return;
    }

    setValidationErrors({});
    const publishNowDate = new Date().toISOString();

    const tikTokAccountIds: string[] = [];
    const nonTikTokPrepared: PreparedPost[] = [];

    for (const [platformId, accountIds] of Object.entries(selectedAccounts)) {
      for (const accountId of accountIds) {
        if (platformId === "tiktok") {
          tikTokAccountIds.push(accountId);
        } else {
          const scheduleSetting =
            accountScheduleSettings[accountId] ?? EMPTY_ACCOUNT_SCHEDULE;
          const type =
            scheduleSetting.mode === "schedule" ? "schedule" : "now";
          const date =
            type === "schedule"
              ? scheduleSetting.scheduledAt
              : publishNowDate;
          nonTikTokPrepared.push({
            type,
            date,
            post: {
              integration: { id: accountId },
              settings: buildSettings(platformId, accountId),
              value: buildPostValue(caption, uploadedMedia),
            },
          });
        }
      }
    }

    try {
      setIsPublishing(true);

      const tasks: Promise<unknown>[] = [];

      if (nonTikTokPrepared.length > 0) {
        const payloads = buildCreatePostPayloads(nonTikTokPrepared, publishNowDate);
        payloads.forEach((p) => tasks.push(createPost(p)));
      }

      for (const accountId of tikTokAccountIds) {
        const scheduleSetting =
          accountScheduleSettings[accountId] ?? EMPTY_ACCOUNT_SCHEDULE;
        const mode =
          scheduleSetting.mode === "schedule" ? "schedule" : "now";
        const date =
          mode === "schedule" ? scheduleSetting.scheduledAt : publishNowDate;
        tasks.push(
          publishTikTokPost(
            buildTikTokPayload(accountId, caption, uploadedMedia, tikTokSettings, mode, date),
          ),
        );
      }

      const results = await Promise.allSettled(tasks);
      const failed = results.filter(
        (r): r is PromiseRejectedResult => r.status === "rejected",
      );
      const succeeded = results.length - failed.length;

      if (failed.length > 0 && succeeded === 0) {
        const err = failed[0].reason;
        const message = err instanceof ApiError ? err.message : "";
        const cleanMessage = message
          .replace(/^[\w.\[\]]+(?=\.[A-Z])\./, "")
          .replace(/:$/, "")
          .trim();
        toast.error(cleanMessage || "Failed to publish. Please try again.");
        return;
      }

      if (failed.length > 0) {
        toast.error(
          `${succeeded} post${succeeded > 1 ? "s" : ""} sent, ${failed.length} failed. Please retry the others.`,
        );
      } else {
        const totalAccounts = tikTokAccountIds.length + nonTikTokPrepared.length;
        const scheduledCount =
          tikTokAccountIds.filter(
            (id) => accountScheduleSettings[id]?.mode === "schedule",
          ).length +
          nonTikTokPrepared.filter((p) => p.type === "schedule").length;

        if (scheduledCount === totalAccounts) {
          toast.success("Posts scheduled!");
        } else if (scheduledCount > 0) {
          toast.success("Posts published and scheduled!");
        } else {
          toast.success("Posts published!");
        }
      }

      globalMutate(
        (key) =>
          typeof key === "string" &&
          (key.startsWith("/overview") || key.startsWith("/posts")),
      );

      setCaption("");
      setUploadedMedia([]);
      setSelectedAccounts({});
      setAccountScheduleSettings({});
      setMediaKey((value) => value + 1);
      onSuccess?.();
    } finally {
      setIsPublishing(false);
    }
  };

  return {
    caption,
    selectedAccounts,
    accountScheduleSettings,
    uploadedMedia,
    isMediaUploading,
    setIsMediaUploading,
    isPublishing,
    mediaKey,
    validationErrors,
    hasVisibleValidationErrors,
    isCaptionLimitReached,
    platforms,
    firstUsername,
    extraCount,
    previewAccounts,
    toggleAccount,
    setAccountScheduleMode,
    setAccountScheduledAt,
    handlePublish,
    handleSaveDraft,
    handleTikTokPublish,
    handleCaptionChange,
    handleMediaChange,
    clearForm,
    isSavingDraft,
  };
}
