import type { Metadata } from "next";
import AIMediaGallery from "./AIMediaGallery";

export const metadata: Metadata = {
  title: "AI Media Gallery",
};

export default function AIMediaGalleryPage() {
  return <AIMediaGallery />;
}
