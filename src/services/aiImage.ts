import { apiRequest } from "@/lib/api/request";

export type ImageAspectRatio = "1:1" | "16:9" | "9:16" | "4:5";

export interface GenerateImageParams {
  prompt: string;
  aspectRatio: ImageAspectRatio;
  variations: number;
  saveToGallery?: boolean;
  imageUrl?: string;
}

export interface GeneratedImage {
  id: string;
  name: string;
  url: string; // original replicate delivery URL — used for save-to-gallery
  path: string; // R2 CDN URL — used for display
  thumbnail: string | null;
  alt: string | null;
}

export interface GalleryItem {
  id: string;
  name: string;
  path: string;
  type: "image" | "video" | "document";
  thumbnail: string | null;
  alt: string | null;
  thumbnailTimestamp: number | null;
  isGenerated?: boolean;
  createdAt: string | null;
  date?: string | null;
}

export interface GalleryResponse {
  pages: number;
  total?: number;
  results: GalleryItem[];
}

export interface GalleryParams {
  page?: number;
  limit?: number;
  type?: "image" | "video" | "document" | "all";
  q?: string;
}

export const galleryUrl = (
  page: number,
  params?: Omit<GalleryParams, "page">,
) => {
  const qs = new URLSearchParams({ page: String(page) });
  if (params?.limit) qs.set("limit", String(params.limit));
  if (params?.type && params.type !== "all") qs.set("type", params.type);
  if (params?.q?.trim()) qs.set("q", params.q.trim());
  return `/media?${qs.toString()}`;
};

export const generatedImagesUrl = (page = 1) =>
  `/media/generated?page=${page}`;

export async function saveGeneratedImages(
  paths: string[],
): Promise<GeneratedImage[]> {
  const data = paths.length === 1 ? { url: paths[0] } : { urls: paths };
  return apiRequest<GeneratedImage[]>({
    url: "/media/replicate/save-generated",
    method: "POST",
    data,
  });
}

