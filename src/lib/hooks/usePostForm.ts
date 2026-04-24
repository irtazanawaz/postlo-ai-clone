import { useState, useEffect, useCallback, useRef } from "react";
import toast from "react-hot-toast";
import { usePostPreview } from "./usePostPreview";
import { createPost, ApiError, type MediaItem } from "@/lib/api";
import { validatePublishPost, MAX_CAPTION_LENGTH, type ValidationErrors } from "@/lib/validation/publishPost";
import type { ScheduleMode } from "@/components/dashboard/PostComposer";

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
  const [caption, setCaption]                   = useState(initialCaption);
  const [selectedAccounts, setSelectedAccounts] = useState<Record<string, Set<string>>>({});
  const [scheduleMode, setScheduleMode]         = useState<ScheduleMode>("now");
  const [scheduledAt, setScheduledAt]           = useState("");
  const [uploadedMedia, setUploadedMedia]       = useState<MediaItem[]>(initialMedia);
  const [isMediaUploading, setIsMediaUploading] = useState(false);
  const [isPublishing, setIsPublishing]         = useState(false);
  const [mediaKey, setMediaKey]                 = useState(0);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  const hasVisibleValidationErrors = Boolean(validationErrors.caption || validationErrors.media);
  const isCaptionLimitReached      = caption.length >= MAX_CAPTION_LENGTH;

  const { platforms, firstUsername, extraCount, boardByAccountId } = usePostPreview(selectedAccounts);

  // Stable ref so the sync callback never causes the effect to re-run
  const syncDraftRef = useRef(onSyncDraft);
  syncDraftRef.current = onSyncDraft;

  useEffect(() => {
    syncDraftRef.current?.(caption, uploadedMedia);
  }, [caption, uploadedMedia]);

  // Live re-validation — only runs after the first failed submit
  useEffect(() => {
    if (!hasVisibleValidationErrors) return;
    const result = validatePublishPost({ caption, uploadedMedia, selectedAccounts, scheduleMode, scheduledAt, isMediaUploading });
    setValidationErrors(result.ok ? {} : result.errors ?? {});
  }, [caption, uploadedMedia, selectedAccounts, scheduleMode, scheduledAt, isMediaUploading, hasVisibleValidationErrors]);

  const toggleAccount = useCallback((platformId: string, accountId: string) => {
    setSelectedAccounts(prev => {
      const current = new Set(prev[platformId] ?? []);
      current.has(accountId) ? current.delete(accountId) : current.add(accountId);
      if (current.size === 0) {
        const { [platformId]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [platformId]: current };
    });
  }, []);

  const buildSettings = (platformId: string, accountId: string) => {
    const pid = platformId.toLowerCase();
    if (pid.includes("youtube")) {
      const firstLine = caption.replace(/<[^>]+>/g, "").split("\n").map(l => l.trim()).find(l => l.length > 0) ?? "";
      return { title: firstLine.slice(0, 100) || "My Video", type: "public" as const };
    }
    if (pid.includes("pinterest")) {
      return { post_type: "post" as const, who_can_reply_post: "everyone" as const, board: boardByAccountId.get(accountId) };
    }
    return { post_type: "post" as const, who_can_reply_post: "everyone" as const };
  };

  const handlePublish = async () => {
    const validation = validatePublishPost({ caption, uploadedMedia, selectedAccounts, scheduleMode, scheduledAt, isMediaUploading });
    if (!validation.ok) {
      setValidationErrors(validation.errors ?? {});
      toast.error(validation.toastMessage);
      return;
    }
    setValidationErrors({});

    const type  = scheduleMode === "schedule" ? "schedule" : "now";
    const date  = scheduleMode === "schedule" ? scheduledAt : new Date().toISOString();
    const posts = Object.entries(selectedAccounts).flatMap(([platformId, accountSet]) =>
      [...accountSet].map(id => ({
        integration: { id },
        settings: buildSettings(platformId, id),
        value: [{ content: caption, delay: 0, image: uploadedMedia }],
      }))
    );

    try {
      setIsPublishing(true);
      await createPost({ type, shortLink: false, date, tags: [], posts });
      toast.success(scheduleMode === "schedule" ? "Post scheduled!" : "Post published!");
      setCaption("");
      setUploadedMedia([]);
      setSelectedAccounts({});
      setScheduleMode("now");
      setScheduledAt("");
      setMediaKey(k => k + 1);
      onSuccess?.();
    } catch (err) {
      if (err instanceof ApiError) {
        const msg = err.message;
        // Backend sends path-prefixed messages like "posts.0.value.0.image.0.File must have a valid extension:"
        // Strip the JSON-path prefix (stops before the first uppercase word)
        const clean = msg.replace(/^[\w.\[\]]+(?=\.[A-Z])\./, "").replace(/:$/, "").trim();
        toast.error(clean || "Failed to publish. Please try again.");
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
    setMediaKey(k => k + 1);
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
    scheduleMode,   setScheduleMode,
    scheduledAt,    setScheduledAt,
    uploadedMedia,
    isMediaUploading, setIsMediaUploading,
    isPublishing,
    mediaKey,
    validationErrors,
    hasVisibleValidationErrors,
    isCaptionLimitReached,
    platforms,
    firstUsername,
    extraCount,
    toggleAccount,
    handlePublish,
    handleCaptionChange,
    handleMediaChange,
    clearForm,
  };
}
