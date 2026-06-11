import type { Metadata } from "next";
import { Suspense } from "react";
import AIPostWriter from "./AIPostWriter";

export const metadata: Metadata = {
  title: "AI Post Writer",
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

const AIPostWriterPage = async () => {
  return (
    <Suspense>
      <AIPostWriter />
    </Suspense>
  );
};

export default AIPostWriterPage;
