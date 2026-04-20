import type { Metadata } from "next";
import AIPostWriter from "./AIPostWriter";

export const metadata: Metadata = {
  title: "AI Post Writer",
};

const AIPostWriterPage = () => {
  return <AIPostWriter />;
};

export default AIPostWriterPage;
