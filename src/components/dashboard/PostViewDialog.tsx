"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Heart, MessageCircle, Send, Bookmark, Eye, BarChart2, ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import Dialog from "@/components/ui/Dialog";


interface StatItem {
  value: string;
  sub: string;
  up: boolean;
}

export interface PostViewPost {
  id: string;
  platform: string;
  username: string;
  avatarLetter: string;
  avatarGradient?: string;
  media: string[];        // array of image/video URLs; empty = placeholder
  caption: string;
  hashtags: string[];
  likes: number;
  comments: number;
  shares: number;
  bookmarks: number;
  stats: {
    totalReach: StatItem;
    avgEngagement: StatItem;
  };
}

export interface PostViewDialogProps {
  open: boolean;
  onClose: () => void;
  post?: PostViewPost;
}


export const DUMMY_POST_VIEW: PostViewPost = {
  id: "demo-1",
  platform: "Instagram",
  username: "@saramitchell",
  avatarLetter: "S",
  avatarGradient: "linear-gradient(135deg,#7B2FFF,#FF6B4A)",
  media: [],
  caption:
    "Stop letting money stress run your life. Gen Z finance course is LIVE — real talk, no spreadsheets. 🔗 Link in bio!",
  hashtags: ["#PersonalFinance", "#GenZMoney"],
  likes: 12000,
  comments: 100000,
  shares: 4200,
  bookmarks: 8900,
  stats: {
    totalReach: { value: "128K", sub: "18% vs last month", up: true },
    avgEngagement: { value: "6.4%", sub: "0.8% this week", up: true },
  },
};


function fmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}K`;
  return String(n);
}

const VIDEO_RE = /\.(mp4|webm)(\?|$)/i;


function EngagementPill({ Icon, count }: { Icon: React.ElementType; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <Icon size={16} style={{ color: "#9A98AA" }} />
      <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#9A98AA" }}>
        {fmt(count)}
      </span>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, up }: {
  icon: React.ElementType; label: string; value: string; sub: string; up: boolean;
}) {
  return (
    <div
      className="flex-1 rounded-xl p-4 flex flex-col gap-2"
      style={{ background: "#252538", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      <Icon size={16} style={{ color: "#F0EEF8" }} />
      <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#8A88A0" }}>{label}</span>
      <p style={{ fontFamily: "var(--font-hero)", fontSize: 28, fontWeight: 500, color: "#F0EEF8", lineHeight: 1 }}>
        {value}
      </p>
      <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: up ? "#22D46B" : "#8A88A0" }}>
        {up && "↑ "}{sub}
      </p>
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

  if (media.length === 0) {
    return (
      <div
        className="w-full rounded-[10px] overflow-hidden flex items-center justify-center"
        style={{
          aspectRatio: "1",
          background: "linear-gradient(135deg,rgba(123,47,255,0.25) 0%,rgba(255,107,74,0.18) 100%)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <Image src="/icons/💸.png" alt="placeholder" width={48} height={48} />
      </div>
    );
  }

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


export default function PostViewDialog({
  open,
  onClose,
  post = DUMMY_POST_VIEW,
}: PostViewDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title="Post View" maxWidth={500}>
      <div className="flex flex-col gap-4 overflow-y-auto">

        <div className="rounded-2xl border border-border" style={{ background: "#1E1E2E" }}>
          <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "#F0EEF8" }}>
              {post.platform} Preview
            </span>
          </div>

          <div className="p-4 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div
                className="size-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                style={{ background: post.avatarGradient ?? "linear-gradient(135deg,#7B2FFF,#FF6B4A)" }}
              >
                {post.avatarLetter}
              </div>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "#F0EEF8" }}>
                {post.username}
              </span>
            </div>

            <MediaSlider media={post.media} />

            <div className="flex items-center gap-4">
              <EngagementPill Icon={Heart} count={post.likes} />
              <EngagementPill Icon={MessageCircle} count={post.comments} />
              <EngagementPill Icon={Send} count={post.shares} />
              <EngagementPill Icon={Bookmark} count={post.bookmarks} />
            </div>

            <p
              className="line-clamp-4"
              style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#9A98AA", lineHeight: 1.6, whiteSpace: "pre-line" }}
            >
              <span style={{ color: "#F0EEF8", fontWeight: 600 }}>{post.username}</span>{" "}
              {post.caption}
            </p>

            {post.hashtags.length > 0 && (
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#7B2FFF" }}>
                {post.hashtags.join(" ")}
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-3">
          <StatCard icon={Eye} label="Total Reach"    {...post.stats.totalReach} />
          <StatCard icon={BarChart2} label="Avg Engagement" {...post.stats.avgEngagement} />
        </div>

      </div>
    </Dialog>
  );
}
