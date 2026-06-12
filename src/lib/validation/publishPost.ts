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

const PLATFORM_IMAGE_LIMITS: Record<string, { name: string; limit: number }> = {
  facebook: { name: "Facebook", limit: 10 },
  instagram: { name: "Instagram", limit: 10 },
  linkedin: { name: "LinkedIn", limit: 20 },
  twitter: { name: "Twitter/X", limit: 4 },
  pinterest: { name: "Pinterest", limit: 1 },
};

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
    (m) => !VIDEO_RE.test(m.path) && !DOC_RE.test(m.path),
  );
  const hasVideo = uploadedMedia.some((m) => VIDEO_RE.test(m.path));
  const imageCount = uploadedMedia.filter(
    (m) => !VIDEO_RE.test(m.path) && !DOC_RE.test(m.path),
  ).length;
  const documents = uploadedMedia.filter(
    (m) => m.type === "document" || DOC_RE.test(m.path),
  );
  const hasDocument = documents.length > 0;

  const activeSelections = Object.entries(selectedAccounts).filter(
    ([, accountIds]) => accountIds.size > 0,
  );
  const accountIds = activeSelections.flatMap(([, ids]) => [...ids]);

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

  const platformIds = activeSelections.map(([p]) => p.toLowerCase());
  const hasFacebook = platformIds.some((p) => p.includes("facebook"));
  const hasInstagram = platformIds.some((p) => p.includes("instagram"));
  const hasLinkedIn = platformIds.some((p) => p.includes("linkedin"));
  const hasTwitter = platformIds.some((p) => p.includes("twitter"));
  const hasTikTok = platformIds.some((p) => p.includes("tiktok"));
  const hasYouTube = platformIds.some((p) => p.includes("youtube"));
  const hasPinterest = platformIds.some((p) => p.includes("pinterest"));
  const hasNonLinkedIn = platformIds.some((p) => !p.includes("linkedin"));

  if (hasDocument && documents.length > 1) {
    const message = "LinkedIn supports only one document per post.";
    return { ok: false, toastMessage: message, errors: { media: message } };
  }

  if (hasDocument && hasNonLinkedIn) {
    const message = "Documents can only be posted to LinkedIn.";
    return { ok: false, toastMessage: message, errors: { media: message } };
  }

  if (hasImage && hasVideo) {
    const blocked: string[] = [];
    if (hasFacebook) blocked.push("Facebook");
    if (hasLinkedIn) blocked.push("LinkedIn");
    if (hasTwitter) blocked.push("Twitter/X");
    if (hasTikTok) blocked.push("TikTok");
    if (hasYouTube) blocked.push("YouTube");
    if (hasPinterest) blocked.push("Pinterest");

    if (blocked.length > 0) {
      const names = blocked.join(", ");
      const verb = blocked.length === 1 ? "does" : "do";
      const message = `${names} ${verb} not support mixing images and videos in the same post.`;
      return { ok: false, toastMessage: message, errors: { media: message } };
    }
  }

  if (hasYouTube && !hasVideo) {
    const message = hasImage
      ? "YouTube supports video posts only."
      : "YouTube requires a video to publish.";
    return { ok: false, toastMessage: message, errors: { media: message } };
  }

  if (imageCount > 0) {
    for (const pId of platformIds) {
      for (const [key, { name, limit }] of Object.entries(
        PLATFORM_IMAGE_LIMITS,
      )) {
        if (pId.includes(key) && imageCount > limit) {
          const message = `${name} allows a maximum of ${limit} image${limit === 1 ? "" : "s"} per post. You uploaded ${imageCount}.`;
          return {
            ok: false,
            toastMessage: message,
            errors: { media: message },
          };
        }
      }
    }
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

  if (hasPinterest && !hasMedia) {
    const message = "Pinterest requires an image or video before publishing.";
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
