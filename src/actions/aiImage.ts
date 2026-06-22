"use server";

import { cookies } from "next/headers";
import type { GeneratedImage } from "@/services/aiImage";

const BACKEND_URL = (
  process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? ""
).replace(/\/$/, "");

const JWT_COOKIE = "auth";

async function authHeader(): Promise<Record<string, string>> {
  const store = await cookies();
  const jwt = store.get(JWT_COOKIE)?.value;
  return jwt ? { Authorization: `Bearer ${jwt}` } : {};
}

export async function generateImageAction(params: {
  prompt: string;
  aspectRatio: string;
  imageUrl?: string;
}): Promise<GeneratedImage[]> {
  const res = await fetch(`${BACKEND_URL}/media/replicate/generate-image`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      ...(await authHeader()),
    },
    body: JSON.stringify({
      prompt: params.prompt,
      model: "black-forest-labs/flux-2-pro",
      aspectRatio: params.aspectRatio,
      variations: 1,
      saveToGallery: false,
      extraInputs: {
        resolution: "1 MP",
        ...(params.imageUrl && {
          image_prompt: params.imageUrl,
          image_prompt_strength: 0.1,
        }),
        output_format: "webp",
        output_quality: 80,
        safety_tolerance: 2,
      },
    }),
    signal: AbortSignal.timeout(120_000),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as { message?: string };
    throw new Error(err.message ?? `Image generation failed (${res.status})`);
  }

  const json = await res.json();
  const data = (json?.data ?? json) as { urls: string[] };
  return data.urls.map((url, i) => ({
    id: `temp-${Date.now()}-${i}`,
    name: `Generated Image ${i + 1}`,
    url,
    path: url,
    thumbnail: null,
    alt: params.prompt,
  }));
}

export async function uploadReferenceImageAction(
  formData: FormData,
): Promise<{ id: string; path: string }> {
  const file = formData.get("file") as File;
  const out = new FormData();
  out.append("file", file, file.name);
  out.append("preventSave", "true");

  const res = await fetch(`${BACKEND_URL}/media/upload-simple`, {
    method: "POST",
    headers: { ...(await authHeader()) },
    body: out,
    signal: AbortSignal.timeout(120_000),
  });

  if (!res.ok) throw new Error(`Upload failed (${res.status})`);
  const json = await res.json();
  const data = (json?.data ?? json) as { id: string; path: string };
  return data;
}

export async function saveGeneratedImagesAction(
  paths: string[],
): Promise<GeneratedImage[]> {
  const data = paths.length === 1 ? { url: paths[0] } : { urls: paths };

  const res = await fetch(`${BACKEND_URL}/media/replicate/save-generated`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      ...(await authHeader()),
    },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(30_000),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as { message?: string };
    throw new Error(err.message ?? `Save failed (${res.status})`);
  }

  return res.json() as Promise<GeneratedImage[]>;
}
