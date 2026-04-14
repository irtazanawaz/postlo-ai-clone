import type { Metadata } from "next";
import AIImageStudio from "./AIImageStudio";

export const metadata: Metadata = {
  title: "AI Image Studio",
};

export default function AIImageStudioPage() {
  return <AIImageStudio />;
}
