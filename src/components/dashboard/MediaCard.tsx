"use client";

import DocPreview, { DOC_RE } from "@/components/dashboard/DocPreview";
import type { GalleryItem } from "@/services/aiImage";

export default function MediaCard({ item }: { item: GalleryItem }) {
  const VIDEO_EXTS = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
  const isDoc = DOC_RE.test(item.path ?? "") || DOC_RE.test(item.name ?? "");
  const isVideo =
    !isDoc &&
    (item.type === "video" ||
      VIDEO_EXTS.test(item.path ?? "") ||
      VIDEO_EXTS.test(item.name ?? ""));
  const formattedDate = item.createdAt
    ? new Date(item.createdAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  const badgeColor = isDoc ? "#3B8BFF" : isVideo ? "#FF6B4A" : "#7B2FFF";
  const badgeLabel = isDoc ? "DOC" : isVideo ? "VID" : "IMG";

  return (
    <div className="rounded-xl overflow-hidden cursor-pointer flex flex-col transition-all duration-200 hover:brightness-110 border border-white/10 hover:border-purple-500/50 hover:shadow-[0_0_16px_rgba(123,47,255,0.3)]">
      <div
        className="relative"
        style={{ aspectRatio: "1 / 1", background: "#1a1a2e" }}
      >
        {isDoc ? (
          <div className="absolute inset-0">
            <DocPreview path={item.path ?? item.name ?? ""} />
          </div>
        ) : isVideo ? (
          <video
            src={item.path}
            poster={item.thumbnail ?? undefined}
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <img
            src={item.thumbnail ?? item.path}
            alt={item.alt ?? item.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: 36,
                height: 36,
                background: "rgba(0,0,0,0.55)",
                backdropFilter: "blur(4px)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </div>
          </div>
        )}

        <span
          className="absolute top-2 right-2 z-10 rounded-md px-1.5 py-0.5 text-[9px] font-bold tracking-wide"
          style={{
            background: badgeColor,
            color: "#fff",
            fontFamily: "var(--font-sans)",
          }}
        >
          {badgeLabel}
        </span>
      </div>

      <div className="p-2.5" style={{ background: "#12121a" }}>
        {/* <p className="truncate" style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, color: "#F0EEF8" }}>
          {item.name}
        </p> */}
        {formattedDate && (
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 10,
              color: "#F0EEF8",
              marginTop: 1,
            }}
          >
            {formattedDate}
          </p>
        )}
      </div>
    </div>
  );
}
