import type { MediaItem } from "@/types/media";

export type ValidationErrors = { caption?: string; media?: string };

export type PublishValidationInput = {
  caption: string;
  uploadedMedia: MediaItem[];
  selectedAccounts: Record<string, Set<string>>;
  scheduleMode: "now" | "schedule" | "best";
  scheduledAt: string;
  isMediaUploading: boolean;
};

export type PublishValidationResult =
  | { ok: true }
  | { ok: false; toastMessage: string; errors?: ValidationErrors };

const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
export const MAX_CAPTION_LENGTH = 2200;

export const validatePublishPost = (input: PublishValidationInput): PublishValidationResult => {
  const {
    caption,
    uploadedMedia,
    selectedAccounts,
    scheduleMode,
    scheduledAt,
    isMediaUploading,
  } = input;

  const trimmedCaption = caption.trim();
  const hasMedia = uploadedMedia.length > 0;
  const hasVideo = uploadedMedia.some((m) => VIDEO_RE.test(m.path));
  const hasImage = uploadedMedia.some((m) => !VIDEO_RE.test(m.path));

  const activeSelections = Object.entries(selectedAccounts).filter(([, accountIds]) => accountIds.size > 0);
  const accountIds = activeSelections.flatMap(([, accountIds]) => [...accountIds]);
  if (accountIds.length === 0) {
    return { ok: false, toastMessage: "Select at least one account to publish to." };
  }

  if (caption.length > MAX_CAPTION_LENGTH) {
    const message = `Caption cannot exceed ${MAX_CAPTION_LENGTH} characters.`;
    return { ok: false, toastMessage: message, errors: { caption: message } };
  }

  if (scheduleMode === "schedule" && !scheduledAt) {
    return { ok: false, toastMessage: "Pick a date and time to schedule." };
  }

  if (scheduleMode === "schedule" && scheduledAt) {
    const scheduledDate = new Date(scheduledAt);
    if (Number.isNaN(scheduledDate.getTime())) {
      return { ok: false, toastMessage: "Pick a valid date and time to schedule." };
    }
    if (scheduledDate.getTime() < Date.now()) {
      return { ok: false, toastMessage: "You cannot schedule a post in the past." };
    }
  }

  if (isMediaUploading) {
    return { ok: false, toastMessage: "Please wait for media to finish uploading." };
  }

  const platformIds = activeSelections.map(([platformId]) => platformId.toLowerCase());
  const hasTikTok = platformIds.some((p) => p.includes("tiktok"));
  const hasInstagram = platformIds.some((p) => p.includes("instagram"));
  const hasPinterest = platformIds.some((p) => p.includes("pinterest"));

  if (hasTikTok && !hasVideo) {
    const message = "TikTok requires at least one video before publishing.";
    return { ok: false, toastMessage: message, errors: { media: message } };
  }

  if (hasInstagram && !hasMedia) {
    const message = "Instagram requires at least one image or video.";
    return { ok: false, toastMessage: message, errors: { media: message } };
  }

  if (hasPinterest && !hasImage) {
    const message = "Pinterest requires at least one image before publishing.";
    return { ok: false, toastMessage: message, errors: { media: message } };
  }

  if (!trimmedCaption && !hasMedia) {
    const message = "Add a caption before publishing.";
    return {
      ok: false,
      toastMessage: message,
      errors: { caption: message, media: message },
    };
  }

  return { ok: true };
}

