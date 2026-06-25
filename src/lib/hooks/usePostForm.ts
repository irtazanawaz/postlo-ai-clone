import { useState, useEffect, useCallback, useRef } from "react";
import toast from "react-hot-toast";
import { useSWRConfig } from "swr";
import { usePostPreview } from "./usePostPreview";
import {
  ApiError,
  type MediaItem,
  type PostSettings,
} from "@/lib/api";
import { createBatchPost, updateBatchPost } from "@/services/posts";
import type { BatchRequestItem } from "@/types/posts";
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
} from "@/types/publish";

interface UsePostFormOptions {
  initialCaption?: string;
  initialMedia?: MediaItem[];
  editGroupId?: string | null;
  isEditingDraft?: boolean;
  initialSelectedAccounts?: Record<string, Set<string>>;
  accountStates?: Record<string, string>;
  accountDates?: Record<string, string>;
  initialScheduledAt?: string;
  onSyncDraft?: (caption: string, uploadedMedia: MediaItem[]) => void;
  onSuccess?: () => void;
  onDraftSaved?: () => void;
}

const DOC_PATH_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;

function getScheduleModeFromPostState(postState: string): ScheduleMode {
  switch (postState.toUpperCase()) {
    case 'DRAFT':
      return 'draft';
    case 'QUEUE':
      return 'schedule';
    case 'PUBLISHED':
    case 'ERROR':
    default:
      return 'now';
  }
}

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


export function usePostForm({
  initialCaption = "",
  initialMedia = [],
  editGroupId = null,
  isEditingDraft = false,
  initialSelectedAccounts,
  accountStates = {},
  accountDates = {},
  initialScheduledAt,
  onSyncDraft,
  onSuccess,
  onDraftSaved,
}: UsePostFormOptions = {}) {
  const initialScheduledAtRef = useRef(initialScheduledAt);
  const [caption, setCaption] = useState(initialCaption);
  const [selectedAccounts, setSelectedAccounts] = useState<
    Record<string, Set<string>>
  >(initialSelectedAccounts ?? {});
  const [accountScheduleSettings, setAccountScheduleSettings] =
    useState<AccountScheduleSettings>(() => {
      if (!initialSelectedAccounts) return {};
      const settings: AccountScheduleSettings = {};
      
      for (const [platformId, accountIds] of Object.entries(initialSelectedAccounts)) {
        for (const accountId of accountIds) {
          const postState = accountStates[accountId];
          if (postState) {
            const mode = getScheduleModeFromPostState(postState);
            const scheduledAt = mode === "schedule" ? (accountDates[accountId] ?? "") : "";
            settings[accountId] = { mode, scheduledAt };
          } else {
            const defaultSchedule = isEditingDraft
              ? { mode: "draft" as ScheduleMode, scheduledAt: "" }
              : initialScheduledAt
                ? { mode: "schedule" as ScheduleMode, scheduledAt: initialScheduledAt }
                : EMPTY_ACCOUNT_SCHEDULE;
            settings[accountId] = defaultSchedule;
          }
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
    setAccountScheduleSettings((prev) => {
      if (prev[accountId]) return prev; // Already has settings
      
      // Check if we have a state for this account
      const postState = accountStates[accountId];
      if (postState) {
        const mode = getScheduleModeFromPostState(postState);
        return { ...prev, [accountId]: { mode, scheduledAt: "" } };
      }
      
      // Fallback to default logic
      if (isEditingDraft) return { ...prev, [accountId]: { mode: "draft" as ScheduleMode, scheduledAt: "" } };
      if (initialScheduledAtRef.current) return { ...prev, [accountId]: { mode: "schedule" as ScheduleMode, scheduledAt: initialScheduledAtRef.current } };
      return { ...prev, [accountId]: EMPTY_ACCOUNT_SCHEDULE };
    });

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
  }, [isEditingDraft, accountStates]);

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
            mode,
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
          mode: prev[accountId]?.mode ?? "schedule",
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

    const batchPosts: BatchRequestItem[] = [];
    for (const [platformId, accountIds] of Object.entries(selectedAccounts)) {
      for (const accountId of accountIds) {
        const scheduleSetting = accountScheduleSettings[accountId] ?? EMPTY_ACCOUNT_SCHEDULE;
        const type =
          scheduleSetting.mode === "schedule" ? "schedule" :
          scheduleSetting.mode === "draft" ? "draft" :
          "now";
        const item: BatchRequestItem = {
          type,
          integration: { id: accountId },
          settings: buildSettings(platformId, accountId),
          value: buildPostValue(caption, uploadedMedia),
        };
        if (type === "schedule") item.date = scheduleSetting.scheduledAt;
        else if (type === "now") item.date = publishNowDate;
        batchPosts.push(item);
      }
    }

    try {
      setIsPublishing(true);

      const payload = { shortLink: false, tags: [], posts: batchPosts };

      if (editGroupId) {
        try {
          await updateBatchPost(editGroupId, payload);
          toast.success("Post updated successfully!");
        } catch (err) {
          const message = err instanceof ApiError ? err.message : "";
          const cleanMessage = message
            .replace(/^[\w.\[\]]+(?=\.[A-Z])\./, "")
            .replace(/:$/, "")
            .trim();
          toast.error(cleanMessage || "Failed to update post. Please try again.");
          return;
        }
      } else {
        try {
          await createBatchPost(payload);

          const selectedCount = Object.values(selectedAccounts).reduce(
            (sum, ids) => sum + ids.size, 0,
          );
          const scheduledCount = batchPosts.filter((p) => p.type === "schedule").length;

          if (scheduledCount > 0 && scheduledCount < selectedCount) {
            toast.success("Posts published and scheduled!");
          } else if (scheduledCount === selectedCount) {
            toast.success("Posts scheduled!");
          } else {
            toast.success("Posts published!");
          }
        } catch (err) {
          const message = err instanceof ApiError ? err.message : "";
          const cleanMessage = message
            .replace(/^[\w.\[\]]+(?=\.[A-Z])\./, "")
            .replace(/:$/, "")
            .trim();
          toast.error(cleanMessage || "Failed to publish. Please try again.");
          return;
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

    const batchPosts: BatchRequestItem[] = Object.entries(selectedAccounts).flatMap(
      ([platformId, accountIds]) =>
        [...accountIds].map((accountId) => ({
          type: "draft" as const,
          integration: { id: accountId },
          settings: buildSettings(platformId, accountId),
          value: buildPostValue(caption, uploadedMedia),
        })),
    );

    const payload = { shortLink: false, tags: [], posts: batchPosts };

    try {
      setIsSavingDraft(true);

      if (editGroupId) {
        await updateBatchPost(editGroupId, payload);
      } else {
        await createBatchPost(payload);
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
    handleCaptionChange,
    handleMediaChange,
    clearForm,
    isSavingDraft,
  };
}
