import type { Metadata } from "next";
import AIPostWriter from "./AIPostWriter";

export const metadata: Metadata = {
  title: "AI Post Writer",
};

export default function AIPostWriterPage() {
  return <AIPostWriter />;
}
