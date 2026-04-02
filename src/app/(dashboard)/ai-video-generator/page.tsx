import type { Metadata } from "next";
import AIVideoGenerator from "./AIVideoGenerator";

export const metadata: Metadata = {
  title: "AI Video Generator",
};

export default function AIVideoGeneratorPage() {
  return <AIVideoGenerator />;
}
