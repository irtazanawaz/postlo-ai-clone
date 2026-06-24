"use client";

import { useState } from "react";

const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
const DOC_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;

interface PostThumbnailProps {
  thumbnail?: string;
  size?: number;
}

export default function PostThumbnail({ thumbnail, size = 48 }: PostThumbnailProps) {
  const [error, setError] = useState(false);

  const sz = `${size}px`;
  const style = { width: sz, height: sz, minWidth: sz };

  const placeholder = (
    <div
      className="rounded-lg flex items-center justify-center shrink-0"
      style={{
        ...style,
        background: "var(--color-dark4)",
        border: "1px solid var(--color-border)",
      }}
    >
      <svg
        width={size * 0.42}
        height={size * 0.42}
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--color-placeholder)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    </div>
  );

  if (!thumbnail || error) return placeholder;

  const isVideo = VIDEO_RE.test(thumbnail);
  const isDoc = DOC_RE.test(thumbnail);

  if (isDoc) {
    const isPdf = /\.pdf(\?|$)/i.test(thumbnail);
    const isPpt = /\.pptx?(\?|$)/i.test(thumbnail);
    return (
      <div
        className="rounded-lg flex flex-col items-center justify-center gap-0.5 shrink-0"
        style={{
          ...style,
          background: "var(--color-dark4)",
          border: "1px solid var(--color-border)",
        }}
      >
        <span style={{ fontSize: size * 0.5, lineHeight: 1 }}>
          {isPdf ? "📄" : isPpt ? "📊" : "📝"}
        </span>
        <span
          className="font-bold uppercase"
          style={{
            fontSize: size * 0.16,
            color: "var(--color-muted3)",
            fontFamily: "var(--font-sans)",
          }}
        >
          {isPdf ? "PDF" : isPpt ? "PPT" : "DOC"}
        </span>
      </div>
    );
  }

  if (isVideo) {
    return (
      <div
        className="relative rounded-lg overflow-hidden shrink-0"
        style={{ ...style, border: "1px solid var(--color-border)" }}
      >
        <video
          src={thumbnail}
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
          onError={() => setError(true)}
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="flex items-center justify-center rounded-full"
            style={{ width: size * 0.42, height: size * 0.42, background: "rgba(0,0,0,0.6)" }}
          >
            <svg width={size * 0.15} height={size * 0.15} viewBox="0 0 24 24" fill="#fff">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={thumbnail}
      alt="Post preview"
      className="rounded-lg object-cover shrink-0"
      style={{ ...style, border: "1px solid var(--color-border)" }}
      onError={() => setError(true)}
    />
  );
}
