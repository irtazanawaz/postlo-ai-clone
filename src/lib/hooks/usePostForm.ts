import { useState, useEffect, useCallback, useRef } from "react";
import toast from "react-hot-toast";
import { usePostPreview } from "./usePostPreview";
import { createPost, ApiError, type MediaItem } from "@/lib/api";
import { validatePublishPost, MAX_CAPTION_LENGTH, type ValidationErrors } from "@/lib/validation/publishPost";
import {
  EMPTY_ACCOUNT_SCHEDULE,
  getDefaultScheduledAt,
  type AccountScheduleSettings,
  type ScheduleMode,
} from "@/types/publish";

interface UsePostFormOptions {
  initialCaption?: string;
  initialMedia?: MediaItem[];
  onSyncDraft?: (caption: string, uploadedMedia: MediaItem[]) => void;
  onSuccess?: () => void;
}

export function usePostForm({
  initialCaption = "",
  initialMedia = [],
  onSyncDraft,
  onSuccess,
}: UsePostFormOptions = {}) {
  const [caption, setCaption] = useState(initialCaption);
  const [selectedAccounts, setSelectedAccounts] = useState<Record<string, Set<string>>>({});
  const [accountScheduleSettings, setAccountScheduleSettings] = useState<AccountScheduleSettings>({});
  const [uploadedMedia, setUploadedMedia] = useState<MediaItem[]>(initialMedia);
  const [isMediaUploading, setIsMediaUploading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [mediaKey, setMediaKey] = useState(0);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  const hasVisibleValidationErrors = Boolean(validationErrors.caption || validationErrors.media);
  const isCaptionLimitReached = caption.length >= MAX_CAPTION_LENGTH;

  const { platforms, firstUsername, extraCount, boardByAccountId } = usePostPreview(selectedAccounts);

  const syncDraftRef = useRef(onSyncDraft);
  syncDraftRef.current = onSyncDraft;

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

    setValidationErrors(result.ok ? {} : result.errors ?? {});
  }, [
    caption,
    uploadedMedia,
    selectedAccounts,
    accountScheduleSettings,
    isMediaUploading,
    hasVisibleValidationErrors,
  ]);

  const toggleAccount = useCallback((platformId: string, accountId: string) => {
    setAccountScheduleSettings((prev) => (
      prev[accountId]
        ? prev
        : { ...prev, [accountId]: EMPTY_ACCOUNT_SCHEDULE }
    ));

    setSelectedAccounts((prev) => {
      const current = new Set(prev[platformId] ?? []);
      current.has(accountId) ? current.delete(accountId) : current.add(accountId);

      if (current.size === 0) {
        const { [platformId]: _removed, ...rest } = prev;
        return rest;
      }

      return { ...prev, [platformId]: current };
    });
  }, []);

  const setAccountScheduleMode = useCallback((_platformId: string, accountId: string, mode: ScheduleMode) => {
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
  }, []);

  const setAccountScheduledAt = useCallback((_platformId: string, accountId: string, value: string) => {
    setAccountScheduleSettings((prev) => ({
      ...prev,
      [accountId]: {
        mode: "schedule",
        scheduledAt: value,
      },
    }));
  }, []);

  const buildSettings = (platformId: string, accountId: string) => {
    const platformKey = platformId.toLowerCase();

    if (platformKey.includes("youtube")) {
      const firstLine = caption
        .replace(/<[^>]+>/g, "")
        .split("\n")
        .map((line) => line.trim())
        .find((line) => line.length > 0) ?? "";

      return {
        title: firstLine.slice(0, 100) || "My Video",
        type: "public" as const,
      };
    }

    if (platformKey.includes("pinterest")) {
      return {
        post_type: "post" as const,
        who_can_reply_post: "everyone" as const,
        board: boardByAccountId.get(accountId),
      };
    }

    return {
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

    const groupedRequests = new Map<
      string,
      {
        type: "now" | "schedule";
        date: string;
        posts: Array<{
          integration: { id: string };
          settings: ReturnType<typeof buildSettings>;
          value: [{ content: string; delay: number; image: MediaItem[] }];
        }>;
      }
    >();

    const publishNowDate = new Date().toISOString();

    for (const [platformId, accountIds] of Object.entries(selectedAccounts)) {
      for (const accountId of accountIds) {
        const scheduleSetting = accountScheduleSettings[accountId] ?? EMPTY_ACCOUNT_SCHEDULE;
        const type = scheduleSetting.mode === "schedule" ? "schedule" : "now";
        const date = type === "schedule" ? scheduleSetting.scheduledAt : publishNowDate;
        const key = `${type}:${type === "schedule" ? date : "now"}`;
        const post = {
          integration: { id: accountId },
          settings: buildSettings(platformId, accountId),
          value: [{ content: caption, delay: 0, image: uploadedMedia }] as [{ content: string; delay: number; image: MediaItem[] }],
        };

        const existingGroup = groupedRequests.get(key);
        if (existingGroup) {
          existingGroup.posts.push(post);
        } else {
          groupedRequests.set(key, { type, date, posts: [post] });
        }
      }
    }

    try {
      setIsPublishing(true);

      await Promise.all(
        [...groupedRequests.values()].map((group) =>
          createPost({
            type: group.type,
            shortLink: false,
            date: group.date,
            tags: [],
            posts: group.posts,
          })
        )
      );

      const selectedCount = Object.values(selectedAccounts).reduce((sum, ids) => sum + ids.size, 0);
      const scheduledCount = Object.values(selectedAccounts).reduce(
        (sum, ids) => sum + [...ids].filter((id) => accountScheduleSettings[id]?.mode === "schedule").length,
        0
      );

      if (scheduledCount > 0 && scheduledCount < selectedCount) {
        toast.success("Posts published and scheduled!");
      } else if (scheduledCount === selectedCount) {
        toast.success("Posts scheduled!");
      } else {
        toast.success("Posts published!");
      }

      setCaption("");
      setUploadedMedia([]);
      setSelectedAccounts({});
      setAccountScheduleSettings({});
      setMediaKey((value) => value + 1);
      onSuccess?.();
    } catch (err) {
      if (err instanceof ApiError) {
        const message = err.message;
        const cleanMessage = message.replace(/^[\w.\[\]]+(?=\.[A-Z])\./, "").replace(/:$/, "").trim();
        toast.error(cleanMessage || "Failed to publish. Please try again.");
      } else {
        toast.error("Failed to publish. Please try again.");
      }
    } finally {
      setIsPublishing(false);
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
    if (value.trim() || uploadedMedia.length > 0) setValidationErrors({});
  }, [uploadedMedia.length]);

  const handleMediaChange = useCallback((media: MediaItem[]) => {
    setUploadedMedia(media);
    if (media.length > 0 || caption.trim()) setValidationErrors({});
  }, [caption]);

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
    toggleAccount,
    setAccountScheduleMode,
    setAccountScheduledAt,
    handlePublish,
    handleCaptionChange,
    handleMediaChange,
    clearForm,
  };
}
