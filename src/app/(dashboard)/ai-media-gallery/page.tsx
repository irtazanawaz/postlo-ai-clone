import type { Metadata } from "next";
import ComingSoonPage from "@/components/marketing/ComingSoonPage";

export const metadata: Metadata = {
  title: "AI Media Gallery",
};

const AIMediaGalleryPage = () => {
  return <ComingSoonPage
      title="Coming Soon"
      description="Browse, organize, and reuse your AI-generated and uploaded media in one place. We are putting the final touches on this feature now."
    />;
};

export default AIMediaGalleryPage;
