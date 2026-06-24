"use client";

import dynamic from "next/dynamic";
import config from "@/sanity/sanity.config";

const NextStudio = dynamic(
  () => import("next-sanity/studio").then((m) => m.NextStudio),
  { ssr: false },
);

export default function StudioWrapper() {
  return <NextStudio config={config} />;
}
