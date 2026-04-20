import ComingSoonPage from "@/components/marketing/ComingSoonPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Image Studio",
};

const AIImageStudioPage = () => {
  return <ComingSoonPage
    title="Coming Soon"
    description="Create post-ready visuals with AI in just a few clicks. We are putting the final touches on this feature now."
  />;
};

export default AIImageStudioPage;
