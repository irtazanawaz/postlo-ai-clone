"use client";

import Link from "next/link";
import { usePageTitle } from "@/hooks/usePageTitle";
import {
  Megaphone, Sparkles, Eye, BarChart2,
  PenLine, ImageIcon, Film, ArrowRight,
  Instagram, Twitter, Linkedin, Facebook, Youtube,
  Clapperboard, Bot, Palette, FileText,
  Camera, Music2, Play, FileImage,
} from "lucide-react";

// ─── Static data ──────────────────────────────────────────────────────────────

const STATS = [
  {
    icon: Megaphone,
    label: "Posts This Month",
    value: "84",
    sub: "31% vs last month",
    up: true,
    gradient: "linear-gradient(90deg,#7B2FFF,#3B8BFF)",
  },
  {
    icon: Sparkles,
    label: "AI Generations",
    value: "47",
    sub: "Posts · Images · Videos",
    up: null,
    gradient: "linear-gradient(90deg,#7B2FFF,#B78FFF)",
  },
  {
    icon: Eye,
    label: "Total Reach",
    value: "128K",
    sub: "18% vs last month",
    up: true,
    gradient: "linear-gradient(90deg,#FF6B4A,#FF3B3B)",
  },
  {
    icon: BarChart2,
    label: "Avg Engagement",
    value: "6.4%",
    sub: "0.8% this week",
    up: true,
    gradient: "linear-gradient(90deg,#22D46B,#3B8BFF)",
  },
];

const QUICK_ACTIONS = [
  { icon: PenLine,    label: "New Post",  sub: "Write & publish",  href: "/dashboard/create" },
  { icon: Sparkles,   label: "AI Write",  sub: "GPT-4 powered",    href: "/dashboard/ai-writer" },
  { icon: ImageIcon,  label: "AI Image",  sub: "Generate visuals", href: "/dashboard/ai-image" },
  { icon: Film,       label: "AI Video",  sub: "Prompt to video",  href: "/dashboard/ai-video" },
];

const CREDITS = [
  { label: "Post Writing",      emoji: "📝", value: "Unlimited",   valueColor: "#00C8FF", pct: 100, gradient: "linear-gradient(90deg,#22D46B,#00C8FF)" },
  { label: "Image Generation",  emoji: "🎨", value: "Unlimited",   valueColor: "#FFD700", pct: 100, gradient: "linear-gradient(90deg,#FF9D4A,#FFD700)" },
  { label: "Video Credits",     emoji: "🎬", value: "31 / 50 used", valueColor: "#8A88A0", pct: 62,  gradient: "linear-gradient(90deg,#7B2FFF,#22D4C8)" },
];

type PlatformKey = "ig" | "tk" | "tw" | "li" | "fb" | "yt";
const PlatformIcon: Record<PlatformKey, React.ElementType> = {
  ig: Camera, tk: Music2, tw: Twitter, li: Linkedin, fb: Facebook, yt: Play,
};

const POSTS: { thumb: React.ElementType; caption: string; platforms: PlatformKey[]; tags: { label: string; color: string; bg: string }[] }[] = [
  {
    thumb: Clapperboard,
    caption: "Morning routine for creators — aesthetic, calm, productive vibes ✨",
    platforms: ["ig", "tk", "yt"],
    tags: [
      { label: "AI Video",  color: "#B78FFF", bg: "rgba(123,47,255,0.15)" },
      { label: "Live",      color: "#22D46B", bg: "rgba(34,212,107,0.12)" },
    ],
  },
  {
    thumb: Bot,
    caption: "Stop letting money stress run your life — Gen Z finance tips 💰",
    platforms: ["ig", "tw", "li"],
    tags: [
      { label: "AI Written", color: "#7BB3FF", bg: "rgba(59,139,255,0.15)" },
      { label: "Live",       color: "#22D46B", bg: "rgba(34,212,107,0.12)" },
    ],
  },
  {
    thumb: FileImage,
    caption: "Futuristic desk setup — neon, minimal, productive. Which is yours?",
    platforms: ["ig", "tw"],
    tags: [
      { label: "AI Image",   color: "#22D4C8", bg: "rgba(34,212,200,0.12)" },
      { label: "Scheduled",  color: "#FF9D4A", bg: "rgba(255,157,74,0.15)" },
    ],
  },
  {
    thumb: FileText,
    caption: "Eco-friendly home office setup — bamboo, plants, minimal waste 🌱",
    platforms: ["ig", "fb"],
    tags: [
      { label: "Draft", color: "#8A88A0", bg: "rgba(138,136,160,0.12)" },
    ],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function OverviewPage() {
  usePageTitle("Overview");

  return (
    <div className="p-5 lg:p-6 flex flex-col gap-5 min-h-full" style={{ background: "#12121a" }}>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map(({ icon: Icon, label, value, sub, up, gradient }) => (
          <div key={label} className="rounded-2xl overflow-hidden border border-border flex flex-col" style={{ background: "#1c1c28" }}>
            <div style={{ height: 3, background: gradient, flexShrink: 0 }} />
            <div className="p-5 flex flex-col gap-2.5 flex-1">
              <Icon className="size-4" style={{ color: "#f0eef8" }} />
              <span style={{ fontSize: 13, fontFamily: "var(--font-sans)", color: "#8A88A0", fontWeight: 500 }}>{label}</span>
              <p style={{ fontFamily: "var(--font-hero)", fontWeight: 700, fontSize: 36, color: "#f0eef8", lineHeight: 1 }}>{value}</p>
              <p className="text-[13px]" style={{ color: up ? "#22D46B" : "#8A88A0", fontFamily: "var(--font-sans)" }}>
                {up && "↑ "}{sub}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom 3-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Quick Actions */}
        <div className="rounded-[16px] border border-border p-5 flex flex-col gap-4" style={{ background: "#1c1c28" }}>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>Quick Actions</p>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map(({ icon: Icon, label, sub, href }) => (
              <Link
                key={label}
                href={href}
                className="rounded-[12px] p-5 flex flex-col items-center justify-center gap-3 border border-border transition-all duration-200 hover:border-white/15 hover:-translate-y-0.5 text-center"
                style={{ background: "#232330", minHeight: 120 }}
              >
                <Icon className="size-6" style={{ color: "#f0eef8" }} />
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#f0eef8" }}>{label}</p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>{sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* AI Credits Usage */}
        <div className="rounded-[16px] border border-border p-5 flex flex-col gap-4" style={{ background: "#1c1c28" }}>
          <div className="flex items-center justify-between">
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>AI Credits Usage</p>
            <button className="text-xs transition-opacity hover:opacity-80 cursor-pointer" style={{ color: "#7b2fff", fontFamily: "var(--font-sans)", fontWeight: 500 }}>
              Top up →
            </button>
          </div>
          <div className="flex flex-col gap-5">
            {CREDITS.map(({ label, emoji, value, valueColor, pct, gradient }) => (
              <div key={label}>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="flex items-center gap-1.5 text-[13px]" style={{ color: "#f0eef8", fontFamily: "var(--font-sans)", fontWeight: 500 }}>
                    <span>{emoji}</span>{label}
                  </span>
                  <span className="text-[13px]" style={{ color: valueColor, fontFamily: "var(--font-sans)", fontWeight: 500 }}>{value}</span>
                </div>
                <div className="h-1.25 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: gradient }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Posts */}
        <div className="rounded-[16px] border border-border p-5 flex flex-col gap-4" style={{ background: "#1c1c28" }}>
          <div className="flex items-center justify-between">
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>Recent Posts</p>
            <Link href="/dashboard/posts" className="flex items-center gap-1 text-xs transition-opacity hover:opacity-80" style={{ color: "#7b2fff", fontFamily: "var(--font-sans)", fontWeight: 500 }}>
              View all <ArrowRight className="size-3" />
            </Link>
          </div>
          <div className="flex flex-col gap-0">
            {POSTS.map(({ thumb: Thumb, caption, platforms, tags }, i) => (
              <div key={i} className="flex items-start gap-3 py-3" style={{ borderBottom: i < POSTS.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                <div className="size-10 rounded-[8px] border border-[#FFFFFF0F] shrink-0 flex items-center justify-center" style={{ background: "#252538" }}>
                  <Thumb className="size-4" style={{ color: "#F0EEF8" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] leading-snug mb-2 line-clamp-1" style={{ color: "#f0eef8", fontFamily: "var(--font-sans)", fontWeight: 400 }}>&ldquo;{caption}&rdquo;</p>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <div className="flex items-center gap-1 mr-0.5">
                      {platforms.map((p) => {
                        const Icon = PlatformIcon[p];
                        return <Icon key={p} className="size-3" style={{ color: "#6b6880" }} />;
                      })}
                    </div>
                    {tags.map(({ label, color, bg }) => (
                      <span key={label} className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ color, background: bg, fontFamily: "var(--font-sans)" }}>{label}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
