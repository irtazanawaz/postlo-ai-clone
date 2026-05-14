"use client";

import dynamic from "next/dynamic";

const DocSlidePreview = dynamic(
  () => import("@/components/dashboard/DocSlidePreviewInner"),
  {
    ssr: false,
    loading: () => (
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ background: "#fff" }}
      >
        <span
          style={{
            fontSize: 11,
            color: "#aaa",
            fontFamily: "var(--font-sans)",
          }}
        >
          Loading…
        </span>
      </div>
    ),
  },
);

export default DocSlidePreview;
