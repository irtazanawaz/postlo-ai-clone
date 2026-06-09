export const PLATFORM_ICON_SRC: Record<string, string> = {
  instagram: "/icons/instagram.png",
  "instagram-standalone": "/icons/instagram.png",
  facebook: "/icons/facebook.png",
  x: "/icons/twitter.png",
  tiktok: "/icons/tiktok.png",
  youtube: "/icons/youtube.png",
  linkedin: "/icons/linkdin.png",
  "linkedin-page": "/icons/linkdin.png",
  pinterest: "/icons/pinterest.png",
  threads: "/icons/threads.png",
  medium: "/icons/medium.png",
};

const NON_SUPPORTED_PLATFORMS = new Set([
  "instagram",
  "instagram-standalone",
  "tiktok",
  "x",
  "threads",
  "pinterest",
  "medium",
  "linkedin",
  "linkedin-page",
]);

const NON_DELETABLE_PLATFORMS = new Set([
  "instagram",
  "instagram-standalone",
  "tiktok",
  "x",
  "threads",
  "pinterest",
  "medium",
]);

export function isPlatformEditable(platformId: string): boolean {
  return !NON_SUPPORTED_PLATFORMS.has(platformId.toLowerCase());
}

export function isPlatformDeletable(platformId: string): boolean {
  return !NON_DELETABLE_PLATFORMS.has(platformId.toLowerCase());
}
