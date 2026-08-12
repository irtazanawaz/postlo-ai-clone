"use client";

import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { ArrowLeft, ArrowRight, ImageIcon } from "lucide-react";
import type { MediaItem } from "@/types/media";
import { DOC_RE } from "@/components/dashboard/DocPreview";
import DocSlidePreview from "@/components/dashboard/DocSlidePreview";

export const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;

export function isVideo(item: MediaItem): boolean {
  return item.type === "video" || VIDEO_RE.test(item.path);
}

export function mediaSrc(item: MediaItem): string | undefined {
  return item.thumbnail || item.path || undefined;
}

export interface LayoutProps {
  caption: string;
  uploadedMedia: MediaItem[];
  username: string;
  avatarUrl: string | null;
  accentColor: string;
  expandable?: boolean;
}

export function VideoPlayer({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  return (
    <video
      src={src}
      className={className ?? "w-full h-full object-cover"}
      controls
      playsInline
      preload="metadata"
    />
  );
}

export function Avatar({
  url,
  name,
  size,
}: {
  url: string | null;
  name: string;
  size: number;
}) {
  const [imgError, setImgError] = useState(false);

  const baseStyle = {
    width: size,
    height: size,
    borderRadius: "50%",
    flexShrink: 0,
  } as const;

  if (url && !imgError) {
    return (
      <img
        src={url}
        alt={name}
        style={{ ...baseStyle, objectFit: "cover" }}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div
      style={{
        ...baseStyle,
        background: "linear-gradient(135deg,var(--color-primary),#FF6B4A)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--color-on-primary)",
        fontWeight: 700,
        fontSize: size < 30 ? 9 : 11,
        fontFamily: "var(--font-sans)",
      }}
    >
      {name?.[0]?.toUpperCase() ?? "?"}
    </div>
  );
}

function SlideItem({ item }: { item: MediaItem }) {
  if (isVideo(item)) return <VideoPlayer src={item.path} />;
  if (item.type === "document" || DOC_RE.test(item.path))
    return <DocSlidePreview path={item.path} />;
  return (
    <img
      src={mediaSrc(item)}
      alt={item.alt || ""}
      className="w-full h-full object-cover"
    />
  );
}

export function MediaSlider({
  media,
  aspectRatio = "1/1",
  borderRadius = 10,
}: {
  media: MediaItem[];
  aspectRatio?: string;
  borderRadius?: number;
}) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
    swiperRef.current?.slideTo(0, 0);
  }, [media.length]);

  if (media.length === 0) return null;

  const isFirst = idx === 0;
  const isLast = idx === media.length - 1;
  const hasMany = media.length > 1;

  return (
    <div className="relative w-full" style={{ aspectRatio }}>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ borderRadius, border: "1px solid var(--color-border)" }}
      >
        <Swiper
          onSwiper={(s) => {
            swiperRef.current = s;
          }}
          onSlideChange={(s) => setIdx(s.activeIndex)}
          style={{ width: "100%", height: "100%" }}
          speed={280}
        >
          {media.map((item) => (
            <SwiperSlide key={item.id}>
              <SlideItem item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {hasMany && (
        <>
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={isFirst}
            className="absolute -left-2.5 top-1/2 -translate-y-1/2 size-6 rounded-full flex items-center justify-center z-10 disabled:pointer-events-none"
            style={{
              background: isFirst
                ? "var(--color-dark4)"
                : "var(--color-primary)",
            }}
          >
            <ArrowLeft
              size={11}
              color={isFirst ? "var(--color-muted3)" : "#fff"}
            />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            disabled={isLast}
            className="absolute -right-2.5 top-1/2 -translate-y-1/2 size-6 rounded-full flex items-center justify-center z-10 disabled:pointer-events-none"
            style={{
              background: isLast ? "var(--color-dark4)" : "var(--color-primary)",
            }}
          >
            <ArrowRight
              size={11}
              color={isLast ? "var(--color-muted3)" : "#fff"}
            />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
            {media.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => swiperRef.current?.slideTo(i)}
                className="rounded-full transition-all"
                style={{
                  width: idx === i ? 7 : 5,
                  height: idx === i ? 7 : 5,
                  background:
                    idx === i ? "var(--color-primary)" : "var(--color-muted3)",
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function Caption({
  text,
  username,
  lines = 8,
  hashtagColor = "var(--color-primary)",
  expandable = false,
}: {
  text: string;
  username?: string;
  lines?: number;
  hashtagColor?: string;
  expandable?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    if (!expandable || expanded) return;
    const el = textRef.current;
    if (el) setOverflows(el.scrollHeight > el.clientHeight + 1);
  }, [text, expandable, expanded]);

  if (!text && !username) return null;

  const hashtags = text.match(/#\w+/g) ?? [];
  const body = text.replace(/#\w+/g, "").trim();

  return (
    <div>
      <p
        ref={textRef}
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 10.5,
          color: "var(--color-muted2)",
          lineHeight: 1.55,
          whiteSpace: "pre-line",
          ...(expandable && !expanded
            ? {
                display: "-webkit-box",
                WebkitLineClamp: lines,
                WebkitBoxOrient: "vertical" as const,
                overflow: "hidden",
              }
            : {}),
        }}
      >
        {username && (
          <span style={{ color: "var(--color-off-white)", fontWeight: 600 }}>
            {username}{" "}
          </span>
        )}
        {body}
      </p>
      {expandable && overflows && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="mt-0.5 transition-colors"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 10,
            fontWeight: 500,
            color: "var(--color-muted3)",
            cursor: "pointer",
            letterSpacing: "0.1px",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--color-off-white)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--color-muted3)")
          }
        >
          {expanded ? "See less" : "See more"}
        </button>
      )}
      {hashtags.length > 0 && (
        <p
          className="mt-0.5"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 10,
            color: hashtagColor,
          }}
        >
          {hashtags.join(" ")}
        </p>
      )}
    </div>
  );
}

export function EmptyMedia() {
  return (
    <div
      className="w-full rounded-[10px] flex items-center justify-center"
      style={{
        aspectRatio: "1/1",
        background:
          "linear-gradient(135deg,color-mix(in srgb,var(--color-primary) 18%,transparent) 0%,rgba(255,107,74,0.12) 100%)",
        border: "1px solid var(--color-border)",
      }}
    >
      <ImageIcon size={36} style={{ color: "var(--color-icon-default)" }} strokeWidth={1.5} />
    </div>
  );
}
