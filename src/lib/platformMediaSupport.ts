import type { MediaItem } from "@/types/media";

const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
const DOC_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;

const PLATFORM_IMAGE_LIMITS: Record<string, { name: string; limit: number }> = {
  facebook: { name: "Facebook", limit: 10 },
  instagram: { name: "Instagram", limit: 10 },
  linkedin: { name: "LinkedIn", limit: 20 },
  twitter: { name: "Twitter/X", limit: 4 },
  pinterest: { name: "Pinterest", limit: 1 },
};

/**
 * Returns a human-readable reason why a platform cannot accept the current
 * media selection, or null if there is no conflict.
 */
export function getPlatformMediaRestriction(
  platformId: string,
  uploadedMedia: MediaItem[],
): string | null {
  if (uploadedMedia.length === 0) return null;

  const pid = platformId.toLowerCase();
  const hasImage = uploadedMedia.some(
    (m) => !VIDEO_RE.test(m.path) && !DOC_RE.test(m.path),
  );
  const hasVideo = uploadedMedia.some((m) => VIDEO_RE.test(m.path));
  const hasDocument = uploadedMedia.some(
    (m) => m.type === "document" || DOC_RE.test(m.path),
  );
  const imageCount = uploadedMedia.filter(
    (m) => !VIDEO_RE.test(m.path) && !DOC_RE.test(m.path),
  ).length;

  if (hasDocument && !pid.includes("linkedin")) {
    return "Documents can only be posted to LinkedIn.";
  }

  if (pid.includes("youtube")) {
    if (hasImage && hasVideo)
      return "YouTube does not support mixing images and videos.";
    if (!hasVideo) return "YouTube supports video posts only.";
    return null;
  }

  if (hasImage && hasVideo && !pid.includes("instagram")) {
    const MIXED_BLOCKED: Record<string, string> = {
      facebook: "Facebook",
      linkedin: "LinkedIn",
      twitter: "Twitter/X",
      tiktok: "TikTok",
      pinterest: "Pinterest",
    };
    const name = Object.entries(MIXED_BLOCKED).find(([k]) =>
      pid.includes(k),
    )?.[1];
    if (name) return `${name} does not support mixing images and videos.`;
  }

  for (const [key, { name, limit }] of Object.entries(PLATFORM_IMAGE_LIMITS)) {
    if (pid.includes(key) && imageCount > limit) {
      return `${name} allows a maximum of ${limit} image${limit === 1 ? "" : "s"} per post.`;
    }
  }

  return null;
}
