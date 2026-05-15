"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import type { MediaItem } from "@/types/media";
import { DOC_RE } from "@/components/dashboard/DocPreview";
import DocSlidePreview from "@/components/dashboard/DocSlidePreview";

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
  const swiperRef = useRef<SwiperType | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const hasMultiple = uploadedMedia.length > 1;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === uploadedMedia.length - 1;

  const btnStyle = (disabled: boolean) => ({
    background: disabled ? "var(--color-dark4)" : "#7B2FFF",
    transition: "background 0.2s ease, transform 0.1s ease, filter 0.15s ease",
  });

  return (
    <div
      className="rounded-2xl border border-border pb-2"
      style={{ background: "var(--color-surface-800)" }}
    >
      <div className="px-4 py-3.5">
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: 13,
            color: "var(--color-off-white)",
          }}
        >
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
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              fontWeight: 600,
              color: "var(--color-off-white)",
            }}
          >
            @{firstUsername ?? "username"}
          </span>
          {extraCount > 0 && (
            <span
              className="min-w-6 min-h-6 flex items-center justify-center rounded-full text-[11px] font-semibold"
              style={{
                background: "rgba(123,47,255,0.2)",
                color: "#B78FFF",
                fontFamily: "var(--font-sans)",
              }}
            >
              +{extraCount}
            </span>
          )}
        </div>

        {/* Media slider */}
        <div className="relative w-full mb-3" style={{ aspectRatio: "1" }}>
          <div
            className="absolute inset-0 rounded-[10px] overflow-hidden"
            style={{
              background:
                uploadedMedia.length === 0
                  ? "linear-gradient(135deg, rgba(123,47,255,0.2) 0%, rgba(255,107,74,0.15) 100%)"
                  : "none",
              border: "1px solid var(--color-border)",
            }}
          >
            {uploadedMedia.length > 0 ? (
              <Swiper
                onSwiper={(s) => {
                  swiperRef.current = s;
                }}
                onSlideChange={(s) => setCurrentIndex(s.activeIndex)}
                style={{ width: "100%", height: "100%" }}
                speed={320}
              >
                {uploadedMedia.map((item, i) => (
                  <SwiperSlide key={i}>
                    {VIDEO_RE.test(item.path) ? (
                      <video
                        src={item.path}
                        className="w-full h-full object-cover"
                        controls
                        playsInline
                      />
                    ) : item.type === "document" || DOC_RE.test(item.path) ? (
                      <DocSlidePreview path={item.path} />
                    ) : (
                      <img
                        src={item.path}
                        alt="preview"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Image
                  src="/icons/💸.png"
                  alt="preview"
                  width={48}
                  height={48}
                />
              </div>
            )}
          </div>

          {hasMultiple && (
            <>
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                disabled={isFirst}
                className="absolute -left-3 top-1/2 -translate-y-1/2 size-8 rounded-full flex items-center justify-center z-10 hover:brightness-110 active:scale-95 disabled:pointer-events-none"
                style={btnStyle(isFirst)}
              >
                <ArrowLeft
                  size={15}
                  strokeWidth={2.5}
                  color={isFirst ? "var(--color-muted)" : "var(--color-off-white)"}
                />
              </button>
              <button
                onClick={() => swiperRef.current?.slideNext()}
                disabled={isLast}
                className="absolute -right-3 top-1/2 -translate-y-1/2 size-8 rounded-full flex items-center justify-center z-10 hover:brightness-110 active:scale-95 disabled:pointer-events-none"
                style={btnStyle(isLast)}
              >
                <ArrowRight
                  size={15}
                  strokeWidth={2.5}
                  color={isLast ? "var(--color-muted)" : "var(--color-off-white)"}
                />
              </button>

              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
                {uploadedMedia.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => swiperRef.current?.slideTo(i)}
                    className="rounded-full"
                    style={{
                      width: currentIndex === i ? 8 : 6,
                      height: currentIndex === i ? 8 : 6,
                      background: currentIndex === i ? "#7B2FFF" : "#FFFFFF",
                      transition: "all 0.2s ease",
                    }}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Caption preview */}
        <p
          className="line-clamp-4"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            color: "var(--color-muted2)",
            lineHeight: 1.6,
            whiteSpace: "pre-line",
          }}
        >
          <span style={{ color: "var(--color-off-white)", fontWeight: 600 }}>
            {firstUsername ?? "username"}
          </span>{" "}
          {caption.slice(0, 120)}
          {caption.length > 120 ? "…" : ""}
        </p>

        {/* Hashtags */}
        {caption.match(/#\w+/g) && (
          <p
            className="mt-1.5"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 11,
              color: "#7B2FFF",
            }}
          >
            {caption.match(/#\w+/g)?.join(" ")}
          </p>
        )}
      </div>
    </div>
  );
}
