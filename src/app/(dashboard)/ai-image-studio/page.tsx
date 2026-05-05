
import type { Metadata } from "next";
import AIImageStudio from "./AIImageStudio";

export const metadata: Metadata = {
  title: "AI Image Studio",
};

const AIImageStudioPage = () => {
  return <AIImageStudio />;
};

export default AIImageStudioPage;
