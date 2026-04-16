import { apiRequest } from "@/lib/api/request";

export type ImageAspectRatio = "1:1" | "16:9" | "9:16" | "4:5";

export interface GenerateImageParams {
  prompt: string;
  aspectRatio: ImageAspectRatio;
  variations: number;
  saveToGallery?: boolean;
}

export interface GeneratedImage {
  id: string;
  name: string;
  path: string;
  thumbnail: string | null;
  alt: string | null;
}

export async function generateImage(params: GenerateImageParams): Promise<GeneratedImage[]> {
  return apiRequest<GeneratedImage[]>({
    url: "/media/replicate/generate-image",
    method: "POST",
    timeout: 120_000,
    data: {
      prompt: params.prompt,
      model: "black-forest-labs/flux-2-pro",
      aspectRatio: params.aspectRatio,
      variations: params.variations,
      saveToGallery: params.saveToGallery ?? false,
      extraInputs: {
        resolution: "1 MP",
        input_images: [],
        output_format: "webp",
        output_quality: 80,
        safety_tolerance: 2,
      },
    },
  });
}
