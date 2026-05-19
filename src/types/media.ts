export interface MediaItem {
  id: string;
  path: string;
  alt: string;
  thumbnail: string;
  thumbnailTimestamp: number;
  type?: "image" | "video" | "document";
  size?: number;
}
