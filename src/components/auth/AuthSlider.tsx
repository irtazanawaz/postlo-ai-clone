"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

import { PostWriterMockup, ImageGenMockup, VideoGenMockup, TitleBar, mockupShell } from "@/components/marketing/home/AIStudio";
import { PlatformsVisual } from "@/components/marketing/how-it-works/HowItWorksFeatures";

function ConnectedPlatformsCard() {
  return (
    <div style={mockupShell}>
      <TitleBar
        label="Connected Platforms"
        icon="/icons/🔗.png"
        gradient="linear-gradient(90deg,#7B2FFF,#FF6B4A)"
      />
      <div style={{ padding: 20 }}>
        <PlatformsVisual />
      </div>
    </div>
  );
}

const SLIDES = [
  {
    card: <ConnectedPlatformsCard />,
    headline: "All your platforms,\none dashboard",
    description: "Stop juggling five different apps. Connect every account with secure Auth — no passwords stored, full connection health monitoring in real time.",
  },
  {
    card: <PostWriterMockup />,
    headline: "Write once, speak\nevery platform's language",
    description: "Each platform has its own tone, limits and culture. Postlo's AI rewrites your caption for each — Instagram stays visual, LinkedIn stays professional, TikTok stays punchy.",
  },
  {
    card: <ImageGenMockup />,
    headline: "Type a prompt.\nGet a post-ready image.",
    description: "Describe what you want and Postlo generates stunning visuals tailored for social media — optimised dimensions, on-brand style, ready to publish.",
  },
  {
    card: <VideoGenMockup />,
    headline: "From prompt to\nviral video in minutes.",
    description: "Describe your video idea, pick duration and style, and Postlo generates it. No editing skills required — ready to post on Reels, TikTok or YouTube Shorts.",
  },
];

export default function AuthSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [current, setCurrent] = useState(0);

  return (
    <div
      className="hidden lg:flex flex-col h-full min-h-screen"
      style={{ background: "#1E1E2E", position: "relative", overflow: "hidden" }}
    >
      <div style={{
        position: "absolute", width: 650, height: 650,
        left: -120, top: -150,
        background: "#7b2fff", opacity: 0.12,
        filter: "blur(60px)", borderRadius: 325,
        zIndex: 1, pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", width: 500, height: 500,
        right: -128, bottom: 54,
        background: "#FF6B4A", opacity: 0.11,
        filter: "blur(60px)", borderRadius: 250,
        zIndex: 2, pointerEvents: "none",
      }} />

      <div className="px-10 pt-6 flex justify-center shrink-0">
        <Link href="/">
          <Image src="/images/Logo.png" alt="Postlo" width={150} height={29} className="object-contain" />
        </Link>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <Swiper
          modules={[Autoplay]}
          loop
          autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: false, stopOnLastSlide: false }}
          speed={1300}
          cssMode={false}
          onSwiper={s => { swiperRef.current = s; }}
          onSlideChange={s => setCurrent(s.realIndex)}
          style={{ width: "100%", height: "100%" }}
        >
          {SLIDES.map((slide, i) => (
            <SwiperSlide key={i} style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "16px 28px 160px" }}>
              <div className="w-full max-w-lg mx-auto">
                {slide.card}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div
          style={{
            position: "absolute", left: 0, bottom: 0, right: 0,
            zIndex: 10,
            background: "linear-gradient(180deg, rgba(99,99,99,0) 0%, rgba(0,0,0,0.25) 38.92%, rgba(0,0,0,0.7) 77.83%)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            padding: "36px 40px 24px",
          }}
        >
          <div key={current} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 14, alignItems: "start", animation: "textSlideIn 0.5s cubic-bezier(0.4,0,0.2,1) both" }}>
            <h2 style={{ fontFamily: "var(--font-hero)", fontSize: "clamp(18px, 2vw, 28px)", fontWeight: 400, color: "#FFFFFF", lineHeight: 1.3, whiteSpace: "pre-line", margin: 0 }}>
              {SLIDES[current].headline}
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(11px, 1.1vw, 14px)", color: "#FFFFFF", lineHeight: "1.6", margin: 0 }}>
              {SLIDES[current].description}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => { swiperRef.current?.slideToLoop(i); setCurrent(i); }}
                style={{
                  height: 2, borderRadius: 3, border: "none", padding: 0, cursor: "pointer",
                  background: i === current ? "#FFFFFF" : "rgba(255,255,255,0.4)",
                  transition: "background 0.35s ease",
                }}
              />
            ))}
          </div>

          <style>{`
            @keyframes textSlideIn {
              from { opacity: 0; transform: translateY(12px); }
              to   { opacity: 1; transform: translateY(0);    }
            }
          `}</style>
        </div>
      </div>
    </div>
  );
}
