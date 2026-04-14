"use client";

import Image from "next/image";
import type { MediaItem } from "@/types/media";

export interface PostPreviewProps {
  caption: string;
  firstUsername?: string | null;
  extraCount?: number;
  uploadedMedia?: MediaItem[];
}

const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;

export default function PostPreview({
  caption,
  firstUsername = null,
  extraCount = 0,
  uploadedMedia = [],
}: PostPreviewProps) {
  const firstMedia = uploadedMedia[0];

  return (
    <div className="rounded-2xl border border-border pb-2" style={{ background: "#1E1E2E" }}>
      <div className="px-4 py-3.5">
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#F0EEF8" }}>
          Post Preview
        </span>
      </div>

      <div className="px-4">
        {/* Account row */}
        <div className="flex items-center gap-2 mb-3">
          <div
            className="size-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ background: "linear-gradient(135deg,#7B2FFF,#FF6B4A)" }}
          >
            {firstUsername?.[0]?.toUpperCase() ?? "?"}
          </div>
          <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 600, color: "#f0eef8" }}>
            @{firstUsername ?? "username"}
          </span>
          {extraCount > 0 && (
            <span
              className="min-w-6 min-h-6 flex items-center justify-center rounded-full text-[11px] font-semibold"
              style={{ background: "rgba(123,47,255,0.2)", color: "#B78FFF", fontFamily: "var(--font-sans)" }}
            >
              +{extraCount}
            </span>
          )}
        </div>

        {/* Media thumbnail */}
        <div
          className="w-full rounded-[10px] flex items-center justify-center mb-3"
          style={{
            aspectRatio: "1",
            background: firstMedia
              ? "none"
              : "linear-gradient(135deg, rgba(123,47,255,0.2) 0%, rgba(255,107,74,0.15) 100%)",
            border: "1px solid rgba(255,255,255,0.07)",
            overflow: "hidden",
          }}
        >
          {firstMedia ? (
            VIDEO_RE.test(firstMedia.path) ? (
              <video src={firstMedia.path} className="w-full h-full object-cover" muted playsInline />
            ) : (
              <img src={firstMedia.path} alt="preview" className="w-full h-full object-cover" />
            )
          ) : (
            <Image src="/icons/💸.png" alt="preview" width={48} height={48} />
          )}
        </div>

        {/* Caption preview */}
        <p
          className="line-clamp-4"
          style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#9A98AA", lineHeight: 1.6, whiteSpace: "pre-line" }}
        >
          <span style={{ color: "#f0eef8", fontWeight: 600 }}>{firstUsername ?? "username"}</span>{" "}
          {caption.slice(0, 120)}{caption.length > 120 ? "…" : ""}
        </p>

        {/* Hashtags */}
        {caption.match(/#\w+/g) && (
          <p className="mt-1.5" style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#7B2FFF" }}>
            {caption.match(/#\w+/g)?.join(" ")}
          </p>
        )}
      </div>
    </div>
  );
}
