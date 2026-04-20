"use client";

import type { GalleryItem } from "@/services/aiImage";

const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
const CARD_BG  = "background: linear-gradient(0deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 100%)";

export default function MediaCard({ item }: { item: GalleryItem }) {
  const isVideo = VIDEO_RE.test(item.path);
  const formattedDate = item.createdAt
    ? new Date(item.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
    : null;

  return (
    <div
      className="rounded-xl overflow-hidden cursor-pointer flex flex-col transition-all duration-200 hover:brightness-110 border border-white/10 hover:border-purple-500/50 hover:shadow-[0_0_16px_rgba(123,47,255,0.3)]">

      <div className="relative" style={{ aspectRatio: "1 / 1", background: CARD_BG }}>
        <img
          src={item.thumbnail ?? item.path}
          alt={item.alt ?? item.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span
          className="absolute top-2 right-2 z-10 rounded-md px-1.5 py-0.5 text-[9px] font-bold tracking-wide"
          style={{ background: isVideo ? "#FF6B4A" : "#7B2FFF", color: "#fff", fontFamily: "var(--font-sans)" }}>
          {isVideo ? "VID" : "IMG"}
        </span>
      </div>

      <div className="p-2.5" style={{ background: "#12121a" }}>
        <p className="truncate" style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, color: "#F0EEF8" }}>
          {item.name}
        </p>
        {formattedDate && (
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "#6B6880", marginTop: 1 }}>
            {formattedDate}
          </p>
        )}
      </div>
    </div>
  );
}
