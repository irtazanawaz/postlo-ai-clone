import type { Metadata } from "next";
import { cookies } from "next/headers";
import AIImageStudio from "./AIImageStudio";
import type { GalleryResponse } from "@/services/aiImage";

export const metadata: Metadata = {
  title: "AI Image Studio",
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

const BACKEND_URL = (
  process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? ""
).replace(/\/$/, "");

const AIImageStudioPage = async () => {
  const cookieStore = await cookies();
  const jwt = cookieStore.get("postlo_backend_jwt")?.value;

  let initialGallery: GalleryResponse | null = null;
  try {
    const res = await fetch(`${BACKEND_URL}/media/generated?page=1`, {
      headers: jwt ? { Authorization: `Bearer ${jwt}` } : {},
      cache: "no-store",
    });
    if (res.ok) initialGallery = (await res.json()) as GalleryResponse;
  } catch {}


  console.log("Initial gallery:", initialGallery);

  return <AIImageStudio initialGallery={initialGallery} />;
};

export default AIImageStudioPage;
