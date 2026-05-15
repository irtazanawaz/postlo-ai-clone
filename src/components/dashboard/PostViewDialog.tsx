"use client";

import { useRef, useState } from "react";
import {
  Calendar,
  ArrowLeft,
  ArrowRight,
  Heart,
  MessageCircle,
  Share2,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import Dialog from "@/components/ui/Dialog";
import { PLATFORM_META } from "./accountCards";
import DocSlidePreview from "@/components/dashboard/DocSlidePreview";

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

const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
const DOC_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;

const STATE_STYLES: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  PUBLISHED: {
    label: "Published",
    color: "#22D46B",
    bg: "rgba(34,212,107,0.12)",
  },
  QUEUE: { label: "Scheduled", color: "#7B2FFF", bg: "rgba(123,47,255,0.15)" },
  ERROR: { label: "Failed", color: "#EF4444", bg: "rgba(239,68,68,0.12)" },
  DRAFT: { label: "Draft", color: "var(--color-muted3)", bg: "rgba(138,136,160,0.12)" },
};

const POST_ACTIONS = [
  {
    Icon: Heart,
    hoverColor: "#EF4444",
    fillOnHover: true,
    align: "left" as const,
  },
  {
    Icon: MessageCircle,
    hoverColor: "#7B2FFF",
    fillOnHover: false,
    align: "left" as const,
  },
  {
    Icon: Share2,
    hoverColor: "#7B2FFF",
    fillOnHover: false,
    align: "left" as const,
  },
];

function StateBadge({ state }: { state: string }) {
  const s = STATE_STYLES[state] ?? {
    label: state,
    color: "var(--color-muted3)",
    bg: "rgba(138,136,160,0.12)",
  };
  return (
    <span
      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
      style={{
        background: s.bg,
        color: s.color,
        border: `1px solid ${s.color}33`,
      }}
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
    background: disabled ? "var(--color-dark4)" : "#7B2FFF",
    transition: "background 0.2s ease",
  });

  if (media.length === 0) return null;

  return (
    <div className="relative w-full" style={{ aspectRatio: "1" }}>
      <div
        className="absolute inset-0 rounded-[10px] overflow-hidden"
        style={{ border: "1px solid var(--color-border)" }}
      >
        <Swiper
          onSwiper={(s) => {
            swiperRef.current = s;
          }}
          onSlideChange={(s) => setCurrentIndex(s.activeIndex)}
          style={{ width: "100%", height: "100%" }}
          speed={320}
        >
          {media.map((url, i) => (
            <SwiperSlide key={i}>
              {VIDEO_RE.test(url) ? (
                <video
                  src={url}
                  className="w-full h-full object-cover"
                  controls
                  playsInline
                />
              ) : DOC_RE.test(url) ? (
                <DocSlidePreview path={url} />
              ) : (
                <img
                  src={url}
                  alt={`media-${i}`}
                  className="w-full h-full object-cover"
                />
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

function PostContent({ content }: { content: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const lines = content.split("\n");
  const hasMultipleLines = lines.length > 5 || content.length > 250;

  return (
    <div>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 13,
          color: "var(--color-off-white)",
          lineHeight: 1.6,
          whiteSpace: "pre-line",
          ...(isExpanded
            ? {}
            : {
                display: "-webkit-box",
                WebkitLineClamp: 4,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }),
        }}
      >
        {content}
      </p>
      {hasMultipleLines && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-1 transition-colors hover:text-[#B78FFF]"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            color: "var(--color-muted3)",
            fontWeight: 500,
          }}
        >
          {isExpanded ? "See less" : "See more"}
        </button>
      )}
    </div>
  );
}

function PostActions() {
  return (
    <div className="flex items-center gap-4 pt-1">
      {POST_ACTIONS.map((action, index) => {
        const { Icon, hoverColor, fillOnHover, align } = action;
        return (
          <button
            key={index}
            className={`flex items-center gap-1.5 transition-colors group`}
            style={{ color: "var(--color-muted3)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted3)")}
          >
            <Icon
              size={20}
              className={fillOnHover ? "group-hover:fill-current" : ""}
            />
          </button>
        );
      })}
    </div>
  );
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export default function PostViewDialog({
  open,
  onClose,
  post,
  loading,
}: PostViewDialogProps) {
  const platformMeta = post ? PLATFORM_META[post.platform] : null;
  const platformLabel =
    platformMeta?.label ??
    (post
      ? post.platform.charAt(0).toUpperCase() + post.platform.slice(1)
      : "");
  const PlatformIcon = platformMeta?.Icon;

  return (
    <Dialog open={open} onClose={onClose} title="Post View" maxWidth={500}>
      {loading || !post ? (
        <div className="flex items-center justify-center min-h-75">
          <div className="flex flex-col items-center gap-3">
            <div className="size-7 border-2 border-[#7B2FFF] border-t-transparent rounded-full animate-spin" />
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 12,
                color: "var(--color-muted3)",
              }}
            >
              Loading post...
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div
            className="rounded-2xl border border-border"
            style={{ background: "var(--color-surface-800)" }}
          >
            <div
              className="px-4 py-3 flex items-center justify-between"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              <div className="flex items-center gap-2">
                {PlatformIcon && (
                  <div
                    className="flex items-center justify-center rounded-md"
                    style={{
                      width: 29,
                      height: 29,
                      border: `1px solid ${platformMeta?.color}33`,
                      background: `${platformMeta?.color}15`,
                    }}
                  >
                    <PlatformIcon
                      size={16}
                      style={{ color: platformMeta?.color ?? "var(--color-off-white)" }}
                    />
                  </div>
                )}
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--color-off-white)",
                  }}
                >
                  {platformLabel}
                </span>
              </div>
              <StateBadge state={post.state} />
            </div>

            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <AccountAvatar
                  picture={post.accountPicture}
                  name={post.accountName}
                />
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--color-off-white)",
                  }}
                >
                  {post.accountName}
                </span>
              </div>

              <MediaSlider media={post.media} />

              {post.media.length > 0 && <PostActions />}

              {post.content && <PostContent content={post.content} />}

              {post.publishDate && (
                <div className="flex items-center gap-1.5">
                  <Calendar size={12} color="var(--color-placeholder)" />
                  <span
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 11,
                      color: "var(--color-placeholder)",
                    }}
                  >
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
