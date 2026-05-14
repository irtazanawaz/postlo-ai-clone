import type { Metadata } from "next";
import ComingSoonPage from "@/components/marketing/ComingSoonPage";

export const metadata: Metadata = {
  title: "AI Video Generator",
};

const AIVideoGeneratorPage = () => {
  return (
    <ComingSoonPage
      title="Coming Soon"
      description="Turn your ideas into post-ready videos with AI in just a few clicks. We are putting the final touches on this feature now."
    />
  );
};

export default AIVideoGeneratorPage;
