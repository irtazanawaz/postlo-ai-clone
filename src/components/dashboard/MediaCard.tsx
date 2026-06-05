"use client";

import { useEffect, useRef, useState } from "react";
import DocPreview, { DOC_RE } from "@/components/dashboard/DocPreview";
import type { GalleryItem } from "@/services/aiImage";

const VIDEO_EXTS = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;

let activeVideo: HTMLVideoElement | null = null;

export default function MediaCard({ item, onClick }: { item: GalleryItem; onClick?: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isDoc = DOC_RE.test(item.path ?? "") || DOC_RE.test(item.name ?? "");
  const isVideo = !isDoc && (item.type === "video" || VIDEO_EXTS.test(item.path ?? "") || VIDEO_EXTS.test(item.name ?? ""));

  const formattedDate = item.createdAt
    ? new Date(item.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
    : null;

  useEffect(() => {
    return () => {
      videoRef.current?.pause();
    };
  }, []);

  const handleClick = () => {
    if (!isVideo) onClick?.();
  };

  const badgeColor = isDoc ? "#3B8BFF" : isVideo ? "#FF6B4A" : "var(--color-primary)";
  const badgeLabel = isDoc ? "DOC" : isVideo ? "VID" : "IMG";

  return (
    <div
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-xl overflow-hidden cursor-pointer flex flex-col transition-all duration-200 hover:-translate-y-0.5 border border-border hover:border-primary/50 hover:shadow-[0_4px_20px_color-mix(in_srgb,var(--color-primary)_20%,transparent)]"
    >
      <div className="relative" style={{ aspectRatio: "1 / 1", background: "var(--color-dark3)" }}>
        {isDoc ? (
          <div className="absolute inset-0">
            <DocPreview path={item.path ?? item.name ?? ""} />
          </div>
        ) : isVideo ? (
          <>
            <video
              ref={videoRef}
              src={item.path}
              poster={item.thumbnail ?? undefined}
              playsInline
              preload="metadata"
              controls={hovered}
              onPlay={() => {
                if (activeVideo && activeVideo !== videoRef.current) {
                  activeVideo.pause();
                }
                activeVideo = videoRef.current;
                setPlaying(true);
              }}
              onPause={() => {
                if (activeVideo === videoRef.current) activeVideo = null;
                setPlaying(false);
              }}
              onEnded={() => {
                if (activeVideo === videoRef.current) activeVideo = null;
                setPlaying(false);
              }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-x-0 top-0"
              style={{ bottom: hovered ? 56 : 0 }}
              onClick={(e) => e.stopPropagation()}
            />
          </>
        ) : (
          <img
            src={item.thumbnail ?? item.path}
            alt={item.alt ?? item.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Show play icon only when video is idle and not hovered */}
        {isVideo && !playing && !hovered && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="flex items-center justify-center rounded-full"
              style={{ width: 36, height: 36, background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </div>
          </div>
        )}

        <span
          className="absolute top-2 right-2 z-10 rounded-md px-1.5 py-0.5 text-[9px] font-bold tracking-wide"
          style={{ background: badgeColor, color: "#fff", fontFamily: "var(--font-sans)" }}
        >
          {badgeLabel}
        </span>
      </div>

      <div className="p-2.5" style={{ background: "var(--color-dark2)" }}>
        {formattedDate && (
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "var(--color-off-white)", marginTop: 1 }}>
            {formattedDate}
          </p>
        )}
      </div>
    </div>
  );
}
