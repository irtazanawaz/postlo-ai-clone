"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import {
  RefreshCw,
  Camera,
  Building2,
  Sparkles,
  Leaf,
  Palette,
  Zap,
} from "lucide-react";
import { AI_STUDIO_TOOLS } from "@/lib/landing-constants";
import Reveal from "@/components/marketing/Reveal";

type TitleBarProps = { label: string; icon: string; gradient: string };

export const TitleBar = ({ label, icon, gradient }: TitleBarProps) => (
  <div>
    <div style={{ height: 3, background: gradient }} />
    <div
      className="flex items-center justify-between"
      style={{
        padding: "10px 14px",
        background: "var(--color-surface-800)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div className="flex items-center gap-2">
        <Image src={icon} alt="" width={16} height={16} />
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 500,
            fontSize: 12,
            color: "var(--color-muted2)",
          }}
        >
          {label}
        </span>
      </div>
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#28C840",
          display: "inline-block",
          boxShadow: "0 0 6px #28C840",
        }}
      />
    </div>
  </div>
);

export const mockupShell: React.CSSProperties = {
  background: "var(--color-dark3)",
  border: "1px solid var(--color-input-border)",
  borderRadius: 16,
  overflow: "hidden",
};

const CAPTIONS = [
  `🚀 Stop waiting for the "perfect time." My new productivity tutorial shows exactly how I went from 0 to 90K followers — using just 2 hours a day. Watch it before your competitors do. Link in bio 👇`,
  "✨ Behind every great video is 10 hours of chaos you never see. New series incoming — it's raw, it's real, it's everything. 👀",
  "🎬 The series I've been building for months is finally here. Behind-the-scenes, no filter. Tag someone who needs to see this.",
];

const PLATFORM_PILLS = [
  { key: "📸 Instagram", icon: "/icons/📸.png", label: "Instagram" },
  { key: "🎵 TikTok", icon: "/icons/🎵.png", label: "TikTok" },
  { key: "💼 LinkedIn", icon: "/icons/💼.png", label: "LinkedIn" },
  { key: "𝕏 Twitter", icon: null, label: "X Twitter" },
];

export const PostWriterMockup = () => {
  const [idea, setIdea] = useState(
    `"Write a post about my new productivity tutorial — make it engaging and motivating for aspiring creators"`,
  );
  const [captionIdx, setCaptionIdx] = useState(0);
  const [platforms, setPlatforms] = useState(
    new Set(["📸 Instagram", "🎵 TikTok", "💼 LinkedIn"]),
  );

  const togglePlatform = (p: string) =>
    setPlatforms((prev) => {
      const n = new Set(prev);
      n.has(p) ? n.delete(p) : n.add(p);
      return n;
    });

  return (
    <div
      style={{
        ...mockupShell,
        background: "var(--color-surface-900)",
        border: "1px solid var(--color-input-border)",
      }}
    >
      <TitleBar
        label="AI Post Writer"
        icon="/icons/post-icon.png"
        gradient="linear-gradient(90deg,var(--color-purple) 0%,var(--color-purple-soft) 100%)"
      />
      <div className="p-4 space-y-3">
        <div
          style={{
            background: "var(--color-dark3)",
            border: "1px solid var(--color-border)",
            borderRadius: 10,
            padding: "10px 12px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 10,
              color: "var(--color-purple)",
              marginBottom: 6,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            Your Prompt
          </p>
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            rows={2}
            className="bg-transparent outline-none resize-none w-full"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              color: "var(--color-muted2)",
              lineHeight: 1.6,
            }}
          />
        </div>
        <div
          style={{
            background: "var(--color-dark4)",
            border: "1px solid color-mix(in srgb, var(--color-purple) 25%, transparent)",
            borderRadius: 10,
            padding: "10px 12px",
          }}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#22d46b",
                display: "inline-block",
                boxShadow: "0 0 5px #22d46b",
              }}
            />
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 10,
                color: "#22D46B",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              Generated
            </p>
          </div>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              color: "var(--color-off-white)",
              lineHeight: 1.6,
            }}
          >
            {CAPTIONS[captionIdx]}
          </p>
          <div className="flex flex-wrap gap-1 mt-2 mb-3">
            {["#CreatorTips", "#ContentCreator"].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 10,
                  color: "var(--color-purple)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {PLATFORM_PILLS.map(({ key, icon, label }) => {
              const active = platforms.has(key);
              return (
                <span
                  key={key}
                  onClick={() => togglePlatform(key)}
                  className="flex items-center gap-1 cursor-pointer transition-all"
                  style={{
                    padding: "3px 9px",
                    borderRadius: 100,
                    fontSize: 10,
                    fontFamily: "var(--font-sans)",
                    fontWeight: 500,
                    background: active ? "var(--color-purple)" : "var(--color-border)",
                    border: `1px solid ${active ? "var(--color-purple)" : "var(--color-border)"}`,
                    color: active ? "#fff" : "var(--color-muted)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {icon && (
                    <img src={icon} alt={label} width={11} height={11} />
                  )}
                  {label}
                </span>
              );
            })}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => {
                toast.success("Caption saved! Ready to post.");
                setIdea("");
              }}
              className="py-2 text-white cursor-pointer transition-opacity hover:opacity-80"
              style={{
                background: "linear-gradient(135deg,var(--color-purple),var(--color-purple-dark))",
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                fontWeight: 600,
                borderRadius: 7,
                maxWidth: 100,
                width: "100%",
              }}
            >
              Use This →
            </button>
            <button
              onClick={() => {
                setCaptionIdx((i) => (i + 1) % CAPTIONS.length);
                toast.success("Caption regenerated!");
              }}
              className="py-2 cursor-pointer transition-opacity hover:opacity-80 flex items-center justify-center gap-1.5"
              style={{
                background: "var(--color-border)",
                border: "1px solid var(--color-border)",
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                color: "var(--color-muted2)",
                borderRadius: 7,
                maxWidth: 100,
                width: "100%",
              }}
            >
              <RefreshCw size={11} />
              Regenerate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const IMAGE_GRID_CELLS = [
  {
    bg: "linear-gradient(135deg,rgba(255,107,74,0.157) 0%,rgba(255,179,71,0.157) 100%)",
    Icon: Camera,
  },
  {
    bg: "linear-gradient(135deg,rgba(123,47,255,0.157) 0%,rgba(255,107,74,0.125) 100%)",
    Icon: Building2,
  },
  {
    bg: "linear-gradient(135deg,rgba(59,139,255,0.125) 0%,rgba(123,47,255,0.125) 100%)",
    Icon: Sparkles,
  },
  {
    bg: "linear-gradient(135deg,rgba(34,212,107,0.125) 0%,rgba(59,139,255,0.125) 100%)",
    Icon: Leaf,
  },
  {
    bg: "linear-gradient(135deg,rgba(255,107,74,0.125) 0%,rgba(123,47,255,0.157) 100%)",
    Icon: Palette,
  },
  {
    bg: "linear-gradient(135deg,rgba(245,197,66,0.125) 0%,rgba(255,107,74,0.125) 100%)",
    Icon: Zap,
  },
];

const IMAGE_STYLE_TABS = [
  "Photorealistic",
  "Cinematic",
  "Illustration",
  "Minimal",
];

export const ImageGenMockup = () => {
  const [activeStyle, setActiveStyle] = useState("Photorealistic");
  const [selectedImg, setSelectedImg] = useState(0);
  const [imgPrompt, setImgPrompt] = useState("");

  return (
    <div style={mockupShell}>
      <TitleBar
        label="AI Image Generator"
        icon="/icons/imgepost-icon.png"
        gradient="linear-gradient(90deg,#FF6B4A 0%,#FFB347 100%)"
      />
      <div className="p-4 space-y-3">
        <div className="flex gap-2">
          {IMAGE_STYLE_TABS.map((label) => {
            const active = activeStyle === label;
            return (
              <span
                key={label}
                onClick={() => setActiveStyle(label)}
                className="cursor-pointer"
                style={{
                  padding: "3px 10px",
                  borderRadius: 100,
                  fontSize: 10,
                  fontFamily: "var(--font-sans)",
                  fontWeight: 500,
                  background: active ? "rgba(255,107,74,0.12)" : "transparent",
                  border: active
                    ? "1px solid #FF6B4A"
                    : "1px solid var(--color-border)",
                  color: active ? "#FF6B4A" : "var(--color-muted)",
                }}
              >
                {label}
              </span>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <div
            className="flex-1"
            style={{
              background: "var(--color-dark4)",
              border: "1px solid var(--color-border)",
              borderRadius: 10,
              padding: "8px 10px",
            }}
          >
            <input
              value={imgPrompt}
              onChange={(e) => setImgPrompt(e.target.value)}
              placeholder="Golden hour rooftop, creator at laptop, cinematic light"
              className="bg-transparent outline-none w-full placeholder:text-muted"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                color: "var(--color-off-white)",
              }}
            />
          </div>
          <button
            onClick={() => {
              toast.success("Images generated!");
              setImgPrompt("");
            }}
            className="cursor-pointer transition-opacity hover:opacity-80 shrink-0"
            style={{
              background: "linear-gradient(112.19deg,#FF6B4A 0%,#FFB347 100%)",
              fontFamily: "var(--font-sans)",
              fontSize: 10,
              fontWeight: 600,
              color: "#fff",
              padding: "12.5px 14px",
              borderRadius: 10,
              whiteSpace: "nowrap",
            }}
          >
            Generate ✦
          </button>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {IMAGE_GRID_CELLS.map(({ bg, Icon }, i) => (
            <div
              key={i}
              onClick={() => setSelectedImg(i)}
              className="rounded-lg flex items-center justify-center cursor-pointer transition-all hover:scale-[1.02]"
              style={{
                aspectRatio: "1",
                background: bg,
                border:
                  i === selectedImg
                    ? "2px solid #FF6B4A"
                    : "1px solid var(--color-border)",
              }}
            >
              <Icon size={22} color="rgba(255,255,255,0.7)" strokeWidth={1.5} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const VIDEO_SETTINGS = [
  { label: "Duration", value: "15 seconds" },
  { label: "Format", value: "9:16 Vertical" },
  { label: "Style", value: "Cinematic" },
  { label: "Platform", value: "TikTok / Reels" },
];

export const VideoGenMockup = () => {
  const [videoPrompt, setVideoPrompt] = useState("");
  const [progress, setProgress] = useState(0);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (!generating) return;
    if (progress >= 100) {
      toast.success("Video generated!");
      const t = setTimeout(() => {
        setGenerating(false);
        setProgress(0);
        setVideoPrompt("");
      }, 3000);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setProgress((p) => Math.min(p + 3, 100)), 80);
    return () => clearTimeout(t);
  }, [generating, progress]);

  const handleGenerate = () => {
    if (generating) return;
    setProgress(0);
    setGenerating(true);
  };

  return (
    <div style={mockupShell}>
      <TitleBar
        label="AI Video Generator"
        icon="/icons/vedio-icon.png"
        gradient="linear-gradient(90deg,#2FFFDC 0%,#3B8BFF 100%)"
      />
      <div className="p-4 space-y-3">
        <div
          style={{
            background: "var(--color-dark4)",
            border: "1px solid var(--color-border)",
            borderRadius: 10,
            padding: "10px 12px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 9,
              color: "#7B2FFF",
              marginBottom: 4,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            Video Prompt
          </p>
          <textarea
            value={videoPrompt}
            onChange={(e) => setVideoPrompt(e.target.value)}
            rows={2}
            className="bg-transparent outline-none resize-none w-full"
            placeholder={`"Cinematic time-lapse of a creator's desk — keyboard typing, coffee steam, golden hour light, 15 seconds, looping"`}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              color: "var(--color-muted2)",
              lineHeight: 1.5,
            }}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {VIDEO_SETTINGS.map(({ label, value }) => (
            <div
              key={label}
              style={{
                background: "var(--color-dark4)",
                border: "1px solid var(--color-border)",
                borderRadius: 8,
                padding: "7px 10px",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 9,
                  color: "var(--color-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  fontWeight: 600,
                  marginBottom: 2,
                }}
              >
                {label}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 11,
                  color: "var(--color-off-white)",
                  fontWeight: 500,
                }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
        {generating || progress > 0 ? (
          <div
            className="rounded-xl overflow-hidden relative flex flex-col items-center justify-center"
            style={{
              background:
                "linear-gradient(102.6deg, rgba(59, 139, 255, 0.14) 0%, rgba(123, 47, 255, 0.09) 100%)",
              border: "1px solid var(--color-border)",
              minHeight: 120,
              paddingBottom: 0,
            }}
          >
            <div className="flex flex-col items-center justify-center gap-2 py-5">
              <div
                className="flex items-center justify-center"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "var(--color-border2)",
                  border: "1px solid var(--color-border2)",
                }}
              >
                <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
                  <path
                    d="M2 1.5L12.5 8L2 14.5V1.5Z"
                    fill="white"
                    fillOpacity="0.85"
                  />
                </svg>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.55)",
                  fontWeight: 400,
                }}
              >
                Generating... {progress}% complete
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 3,
                background: "var(--color-border)",
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  background: "linear-gradient(90deg,#7b2fff,#3b8bff)",
                  transition: "width 0.08s linear",
                }}
              />
            </div>
          </div>
        ) : (
          <button
            onClick={handleGenerate}
            className="w-full py-2.5 rounded-full text-white cursor-pointer transition-opacity hover:opacity-80"
            style={{
              background: "linear-gradient(135deg,#3b8bff,#7b2fff)",
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            ✦ Generate Video
          </button>
        )}
      </div>
    </div>
  );
};

export default function AIStudio() {
  return (
    <section
      id="ai-studio"
      style={{ background: "var(--color-dark)", padding: "60px 24px" }}
      className="lg:py-25!"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-10 lg:mb-20">
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 600,
                fontSize: 11,
                lineHeight: "14px",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                color: "#ff6b4a",
                marginBottom: 20,
              }}
            >
              AI Studio
            </p>
            <h2
              className="text-[24px] md:text-[36px] lg:text-[52px] leading-tight max-w-275 mx-auto lg:leading-15.75"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                color: "var(--color-off-white)",
                letterSpacing: 0,
                marginBottom: 20,
              }}
            >
              ONE AI STUDIO FOR WRITING, IMAGE GENERATION, AND VIDEO CREATION
            </h2>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: 16,
                lineHeight: "27px",
                color: "var(--color-muted2)",
                maxWidth: 600,
                margin: "0 auto",
              }}
            >
              Powered by advanced AI models, Postlo helps creators generate
              captions, visuals, and videos faster so they can keep up with
              content demands without expanding their workload.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-12 lg:gap-20">
          {AI_STUDIO_TOOLS.map(
            (
              { number, label, badgeText, badge, title, description, bullets },
              i,
            ) => {
              const Mockup = [PostWriterMockup, ImageGenMockup, VideoGenMockup][
                i
              ];
              return (
                <div
                  key={number}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
                >
                  <Reveal delay={0}>
                    <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
                      <Mockup />
                    </div>
                  </Reveal>
                  <Reveal delay={100}>
                    <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                      <div className="relative" style={{ minHeight: 80 }}>
                        <span
                          style={{
                            fontFamily: "var(--font-hero)",
                            fontWeight: 700,
                            fontSize: 100,
                            lineHeight: "80px",
                            letterSpacing: "-5px",
                            color: "var(--color-dark3)",
                            userSelect: "none",
                            pointerEvents: "none",
                            zIndex: 0,
                          }}
                        >
                          {number}
                        </span>
                        <div
                          style={{
                            position: "relative",
                            zIndex: 1,
                            paddingTop: 14,
                            paddingLeft: 4,
                          }}
                        >
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              padding: "6px 14px 5px",
                              borderRadius: 100,
                              background: badge.bg,
                              border: `1px solid ${badge.border}`,
                              fontFamily: "var(--font-sans)",
                              fontWeight: 600,
                              fontSize: 11,
                              lineHeight: "14px",
                              color: badge.color,
                              marginBottom: 18,
                            }}
                          >
                            {badgeText}
                          </span>
                        </div>
                        <p
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontWeight: 700,
                            fontSize: 11,
                            lineHeight: "14px",
                            letterSpacing: "2.5px",
                            textTransform: "uppercase",
                            color: "#ff6b4a",
                            marginBottom: 6,
                          }}
                        >
                          {label}
                        </p>
                      </div>
                      <h3
                        style={{
                          fontFamily: "var(--font-hero)",
                          fontWeight: 500,
                          fontSize: "clamp(1.4rem,2.8vw,28px)",
                          lineHeight: "36px",
                          textTransform: "uppercase",
                          color: "var(--color-off-white)",
                          marginBottom: 6,
                        }}
                      >
                        {title}
                      </h3>
                      <p
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontWeight: 300,
                          fontSize: 14,
                          lineHeight: "25px",
                          color: "var(--color-muted2)",
                          marginBottom: 10,
                        }}
                      >
                        {description}
                      </p>
                      <ul
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 7,
                        }}
                      >
                        {bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <Image
                              src="/icons/check.png"
                              alt=""
                              width={12}
                              height={12}
                            />
                            <span
                              style={{
                                fontFamily: "var(--font-sans)",
                                fontWeight: 300,
                                fontSize: 13,
                                lineHeight: "21px",
                                color: "var(--color-muted2)",
                              }}
                            >
                              {b}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}
