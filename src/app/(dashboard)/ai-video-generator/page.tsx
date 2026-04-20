import type { Metadata } from "next";
import AIVideoGenerator from "./AIVideoGenerator";

export const metadata: Metadata = {
  title: "AI Video Generator",
};

const AIVideoGeneratorPage = () => {
  return <AIVideoGenerator />;
};

export default AIVideoGeneratorPage;
