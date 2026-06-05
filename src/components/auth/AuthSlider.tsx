"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

import { FiLink } from "react-icons/fi";
import {
  PostWriterMockup,
  ImageGenMockup,
  VideoGenMockup,
  TitleBar,
  mockupShell,
} from "@/components/marketing/home/AIStudio";
import { PlatformsVisual } from "@/components/marketing/how-it-works/HowItWorksFeatures";

function ConnectedPlatformsCard() {
  return (
    <div style={mockupShell}>
      <TitleBar
        label="Connected Platforms"
        icon={FiLink}
        gradient="linear-gradient(90deg,var(--color-primary),#FF6B4A)"
      />
      <div className="p-5">
        <PlatformsVisual />
      </div>
    </div>
  );
}

const SLIDES = [
  {
    card: <ConnectedPlatformsCard />,
    headline: "All your platforms,\none dashboard",
    description:
      "Stop juggling five different apps. Connect every account with secure Auth — no passwords stored, full connection health monitoring in real time.",
  },
  {
    card: <PostWriterMockup />,
    headline: "Write once, speak\nevery platform's language",
    description:
      "Each platform has its own tone, limits and culture. Postlo's AI rewrites your caption for each — Instagram stays visual, LinkedIn stays professional, TikTok stays punchy.",
  },
  {
    card: <ImageGenMockup />,
    headline: "Type a prompt.\nGet a post-ready image.",
    description:
      "Describe what you want and Postlo generates stunning visuals tailored for social media — optimised dimensions, on-brand style, ready to publish.",
  },
  {
    card: <VideoGenMockup />,
    headline: "From prompt to\nviral video in minutes.",
    description:
      "Describe your video idea, pick duration and style, and Postlo generates it. No editing skills required — ready to post on Reels, TikTok or YouTube Shorts.",
  },
];

export default function AuthSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [current, setCurrent] = useState(0);

  return (
    <div
      className="hidden lg:flex flex-col h-full min-h-screen relative overflow-hidden"
      style={{
        background: "linear-gradient(145deg, #12121a 0%, #0a0a0f 100%)",
      }}
    >
      {/* Orbs */}
      <div
        className="absolute z-1 rounded-full pointer-events-none"
        style={{
          width: 700,
          height: 700,
          left: -140,
          top: -180,
          background: "var(--color-primary)",
          opacity: 0.18,
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute z-[2] rounded-full pointer-events-none"
        style={{
          width: 500,
          height: 500,
          right: -128,
          bottom: 54,
          background: "#FF6B4A",
          opacity: 0.14,
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute z-1 rounded-full pointer-events-none"
        style={{
          width: 300,
          height: 300,
          left: "50%",
          top: "35%",
          transform: "translateX(-50%)",
          background: "var(--color-primary)",
          opacity: 0.07,
          filter: "blur(60px)",
        }}
      />

      <div className="px-10 pt-6 flex justify-center shrink-0">
        <Link href="/">
          <Image
            src="/images/Logo.png"
            alt="Postlo"
            width={0}
            height={0}
            sizes="200px"
            style={{ width: "auto", height: 29 }}
          />
        </Link>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <Swiper
          modules={[Autoplay]}
          loop
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
            stopOnLastSlide: false,
          }}
          speed={1300}
          cssMode={false}
          onSwiper={(s) => {
            swiperRef.current = s;
          }}
          onSlideChange={(s) => setCurrent(s.realIndex)}
          style={{ width: "100%", height: "100%" }}
        >
          {SLIDES.map((slide, i) => (
            <SwiperSlide
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "16px 28px 160px",
              }}
            >
              <div className="w-full max-w-lg mx-auto">{slide.card}</div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div
          className="absolute left-0 bottom-0 right-0 z-10 px-10 pt-9 pb-6"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, #0a0a0f 55%)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          <div
            key={current}
            className="grid grid-cols-2 gap-6 mb-3.5 items-start"
            style={{
              animation: "textSlideIn 0.5s cubic-bezier(0.4,0,0.2,1) both",
            }}
          >
            <h2
              className="font-normal leading-[1.3] whitespace-pre-line m-0"
              style={{
                fontFamily: "var(--font-hero)",
                fontSize: "clamp(18px, 2vw, 28px)",
                color: "#f0eef8",
              }}
            >
              {SLIDES[current].headline}
            </h2>
            <p
              className="leading-[1.6] m-0"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(11px, 1.1vw, 14px)",
                color: "#9a98aa",
              }}
            >
              {SLIDES[current].description}
            </p>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  swiperRef.current?.slideToLoop(i);
                  setCurrent(i);
                }}
                className="h-0.5 rounded-[3px] border-0 p-0 cursor-pointer transition-colors duration-350 ease-in-out"
                style={{
                  background:
                    i === current ? "#f0eef8" : "rgba(240,238,248,0.35)",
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
