import type { MediaItem } from "@/types/media";
import type { AccountScheduleSettings } from "@/types/publish";

export type ValidationErrors = { caption?: string; media?: string };

export type PublishValidationInput = {
  caption: string;
  uploadedMedia: MediaItem[];
  selectedAccounts: Record<string, Set<string>>;
  accountScheduleSettings: AccountScheduleSettings;
  isMediaUploading: boolean;
};

export type PublishValidationResult =
  | { ok: true }
  | { ok: false; toastMessage: string; errors?: ValidationErrors };

const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
const DOC_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;
export const MAX_CAPTION_LENGTH = 2200;

export const validatePublishPost = (
  input: PublishValidationInput,
): PublishValidationResult => {
  const {
    caption,
    uploadedMedia,
    selectedAccounts,
    accountScheduleSettings,
    isMediaUploading,
  } = input;

  const trimmedCaption = caption.trim();
  const hasMedia = uploadedMedia.length > 0;
  const hasImage = uploadedMedia.some(
    (media) => !VIDEO_RE.test(media.path) && !DOC_RE.test(media.path),
  );
  const documents = uploadedMedia.filter(
    (media) => media.type === "document" || DOC_RE.test(media.path),
  );
  const hasDocument = documents.length > 0;

  const activeSelections = Object.entries(selectedAccounts).filter(
    ([, accountIds]) => accountIds.size > 0,
  );
  const accountIds = activeSelections.flatMap(([, accountIds]) => [
    ...accountIds,
  ]);

  if (accountIds.length === 0) {
    return {
      ok: false,
      toastMessage: "Select at least one account to publish to.",
    };
  }

  if (caption.length > MAX_CAPTION_LENGTH) {
    const message = `Caption cannot exceed ${MAX_CAPTION_LENGTH} characters.`;
    return { ok: false, toastMessage: message, errors: { caption: message } };
  }

  for (const accountId of accountIds) {
    const scheduleSetting = accountScheduleSettings[accountId];
    if (scheduleSetting?.mode !== "schedule") continue;

    if (!scheduleSetting.scheduledAt) {
      return {
        ok: false,
        toastMessage: "Pick a date and time for each scheduled account.",
      };
    }

    const scheduledDate = new Date(scheduleSetting.scheduledAt);
    if (Number.isNaN(scheduledDate.getTime())) {
      return {
        ok: false,
        toastMessage: "Pick a valid date and time for each scheduled account.",
      };
    }

    if (scheduledDate.getTime() < Date.now()) {
      return {
        ok: false,
        toastMessage: "You cannot schedule a post in the past.",
      };
    }
  }

  if (isMediaUploading) {
    return {
      ok: false,
      toastMessage: "Please wait for media to finish uploading.",
    };
  }

  const platformIds = activeSelections.map(([platformId]) =>
    platformId.toLowerCase(),
  );
  const hasTikTok = platformIds.some((platformId) =>
    platformId.includes("tiktok"),
  );
  const hasInstagram = platformIds.some((platformId) =>
    platformId.includes("instagram"),
  );
  const hasPinterest = platformIds.some((platformId) =>
    platformId.includes("pinterest"),
  );
  const hasNonLinkedIn = platformIds.some(
    (platformId) => !platformId.includes("linkedin"),
  );

  if (hasDocument && documents.length > 1) {
    const message = "LinkedIn supports only one document per post.";
    return { ok: false, toastMessage: message, errors: { media: message } };
  }

  if (hasDocument && hasNonLinkedIn) {
    const message = "Documents can only be posted to LinkedIn.";
    return { ok: false, toastMessage: message, errors: { media: message } };
  }

  if (hasTikTok && !hasMedia) {
    const message =
      "TikTok requires at least one image or video before publishing.";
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
};
