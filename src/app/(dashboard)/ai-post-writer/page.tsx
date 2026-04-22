import type { Metadata } from "next";
import { Suspense } from "react";
import AIPostWriter from "./AIPostWriter";

export const metadata: Metadata = {
  title: "AI Post Writer",
};

const AIPostWriterPage = () => {
  return (
    <Suspense>
      <AIPostWriter />
    </Suspense>
  );
};

export default AIPostWriterPage;
