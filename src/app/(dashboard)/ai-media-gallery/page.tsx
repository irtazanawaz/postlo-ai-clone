import type { Metadata } from "next";
import AIMediaGallery from "./AIMediaGallery";

export const metadata: Metadata = {
  title: "AI Media Gallery",
};

const AIMediaGalleryPage = () => {
  return <AIMediaGallery />;
};

export default AIMediaGalleryPage;
