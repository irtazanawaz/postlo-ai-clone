"use client";

import { useRef, useState } from "react";
import { Calendar, ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import Dialog from "@/components/ui/Dialog";

export interface PostViewPost {
  id: string;
  platform: string;
  accountName: string;
  accountPicture: string;
  media: string[];
  content: string;
  state: string;
  publishDate: string;
}

export interface PostViewDialogProps {
  open: boolean;
  onClose: () => void;
  post?: PostViewPost;
  loading?: boolean;
}

const VIDEO_RE = /\.(mp4|webm)(\?|$)/i;

const STATE_STYLES: Record<string, { label: string; color: string; bg: string }> = {
  PUBLISHED: { label: "Published", color: "#22D46B", bg: "rgba(34,212,107,0.12)"  },
  QUEUE:     { label: "Scheduled", color: "#7B2FFF", bg: "rgba(123,47,255,0.15)"  },
  ERROR:     { label: "Failed",    color: "#EF4444", bg: "rgba(239,68,68,0.12)"   },
  DRAFT:     { label: "Draft",     color: "#8A88A0", bg: "rgba(138,136,160,0.12)" },
};

function StateBadge({ state }: { state: string }) {
  const s = STATE_STYLES[state] ?? { label: state, color: "#8A88A0", bg: "rgba(138,136,160,0.12)" };
  return (
    <span
      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.color}33` }}
    >
      {s.label}
    </span>
  );
}

function AccountAvatar({ picture, name }: { picture: string; name: string }) {
  const [imgError, setImgError] = useState(false);
  if (picture && !imgError) {
    return (
      <img
        src={picture}
        alt={name}
        className="size-8 rounded-full object-cover shrink-0"
        onError={() => setImgError(true)}
      />
    );
  }
  return (
    <div
      className="size-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
      style={{ background: "linear-gradient(135deg,#7B2FFF,#3B8BFF)" }}
    >
      {name?.[0]?.toUpperCase() ?? "?"}
    </div>
  );
}

function MediaSlider({ media }: { media: string[] }) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const hasMultiple = media.length > 1;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === media.length - 1;

  const btnStyle = (disabled: boolean) => ({
    background: disabled ? "#252538" : "#7B2FFF",
    transition: "background 0.2s ease",
  });

  if (media.length === 0) return null;

  return (
    <div className="relative w-full" style={{ aspectRatio: "1" }}>
      <div
        className="absolute inset-0 rounded-[10px] overflow-hidden"
        style={{ border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <Swiper
          onSwiper={s => { swiperRef.current = s; }}
          onSlideChange={s => setCurrentIndex(s.activeIndex)}
          style={{ width: "100%", height: "100%" }}
          speed={320}
        >
          {media.map((url, i) => (
            <SwiperSlide key={i}>
              {VIDEO_RE.test(url) ? (
                <video src={url} className="w-full h-full object-cover" muted playsInline />
              ) : (
                <img src={url} alt={`media-${i}`} className="w-full h-full object-cover" />
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {hasMultiple && (
        <>
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={isFirst}
            className="absolute -left-3 top-1/2 -translate-y-1/2 size-8 rounded-full flex items-center justify-center z-10 hover:brightness-110 active:scale-95 disabled:pointer-events-none"
            style={btnStyle(isFirst)}
          >
            <ArrowLeft size={15} strokeWidth={2.5} color={isFirst ? "#5D5D5D" : "#F0EEF8"} />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            disabled={isLast}
            className="absolute -right-3 top-1/2 -translate-y-1/2 size-8 rounded-full flex items-center justify-center z-10 hover:brightness-110 active:scale-95 disabled:pointer-events-none"
            style={btnStyle(isLast)}
          >
            <ArrowRight size={15} strokeWidth={2.5} color={isLast ? "#5D5D5D" : "#F0EEF8"} />
          </button>

          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
            {media.map((_, i) => (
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
  );
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export default function PostViewDialog({ open, onClose, post, loading }: PostViewDialogProps) {
  const platformLabel = post
    ? post.platform.charAt(0).toUpperCase() + post.platform.slice(1)
    : "";

  return (
    <Dialog open={open} onClose={onClose} title="Post View" maxWidth={500}>
      {loading || !post ? (
        <div className="flex items-center justify-center min-h-75">
          <div className="flex flex-col items-center gap-3">
            <div className="size-7 border-2 border-[#7B2FFF] border-t-transparent rounded-full animate-spin" />
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#8A88A0" }}>
              Loading post...
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-border" style={{ background: "#1E1E2E" }}>
            <div
              className="px-4 py-3 flex items-center justify-between"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
            >
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "#F0EEF8" }}>
                {platformLabel} Post
              </span>
              <StateBadge state={post.state} />
            </div>

            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <AccountAvatar picture={post.accountPicture} name={post.accountName} />
                <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "#F0EEF8" }}>
                  {post.accountName}
                </span>
              </div>

              <MediaSlider media={post.media} />

              {post.content && (
                <>
                  <style>{`.post-content-scroll::-webkit-scrollbar{width:4px}.post-content-scroll::-webkit-scrollbar-track{background:transparent}.post-content-scroll::-webkit-scrollbar-thumb{background:#3a3a55;border-radius:4px}`}</style>
                  <div
                    className="post-content-scroll overflow-y-auto rounded-lg px-3 py-2.5"
                    style={{ maxHeight: 160, background: "#252538", border: "1px solid rgba(255,255,255,0.06)", scrollbarWidth: "thin", scrollbarColor: "#3a3a55 transparent" }}
                  >
                    <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#C0BED0", lineHeight: 1.65, whiteSpace: "pre-line" }}>
                      {post.content}
                    </p>
                  </div>
                </>
              )}

              {post.publishDate && (
                <div className="flex items-center gap-1.5">
                  <Calendar size={12} color="#5A5870" />
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#5A5870" }}>
                    {formatDate(post.publishDate)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Dialog>
  );
}
