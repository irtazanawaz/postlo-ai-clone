"use client";

import Link from "next/link";
import ProgressBar from "@/components/ui/ProgressBar";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import {
  Megaphone, Sparkles, Eye,
  Camera, Music2, Play,
} from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin, FaFacebook } from "react-icons/fa";


type PlatformKey = "ig" | "tk" | "tw" | "li" | "fb" | "yt";

interface StatItem {
  icon?: React.ElementType;
  iconSrc?: string;
  label: string;
  value: string;
  sub: string;
  up: boolean | null;
  gradient: string;
}

interface QuickAction {
  iconSrc: string;
  label: string;
  sub: string;
  href: string;
}

interface CreditItem {
  label: string;
  emoji: string;
  displayValue: string;
  valueColor: string;
  used: number;
  max: number;
  gradient: string;
}

interface PostTag {
  label: string;
  color: string;
  bg: string;
}

interface RecentPost {
  thumb: string;
  caption: string;
  platforms: PlatformKey[];
  tags: PostTag[];
}


const STATS: StatItem[] = [
  { icon: Megaphone, label: "Posts This Month", value: "84", sub: "31% vs last month", up: true, gradient: "#7B2FFF" },
  { icon: Sparkles, label: "AI Generations", value: "47", sub: "Posts · Images · Videos", up: null, gradient: "#00D4C8" },
  { icon: Eye, label: "Total Reach", value: "128K", sub: "18% vs last month", up: true, gradient: "#FF6B4A" },
  { iconSrc: "/icons/📈.png", label: "Avg Engagement", value: "6.4%", sub: "0.8% this week", up: true, gradient: "#22D46B" },
];

const QUICK_ACTIONS: QuickAction[] = [
  { iconSrc: "/icons/✏️.png",           label: "New Post", sub: "Write & publish", href: "/create-post" },
  { iconSrc: "/icons/✍️.png",           label: "AI Write", sub: "GPT-4 powered",   href: "/ai-post-writer" },
  { iconSrc: "/icons/imgepost-icon.png", label: "AI Image", sub: "Generate visuals", href: "/ai-image-studio" },
  { iconSrc: "/icons/vedio-icon.png",   label: "AI Video", sub: "Prompt to video",  href: "/ai-video-generator" },
];

const CREDITS: CreditItem[] = [
  { label: "Post Writing",     emoji: "✍️ ", displayValue: "Unlimited",    valueColor: "#00D4C8", used: 100, max: 100, gradient: "linear-gradient(90deg, #00D4C8 0%, #3B8BFF 100%)" },
  { label: "Image Generation", emoji: "🎨",  displayValue: "Unlimited",    valueColor: "#00D4C8", used: 100, max: 100, gradient: "linear-gradient(90deg, #FF6B4A 0%, #F5C542 100%)" },
  { label: "Video Credits",    emoji: "🎬",  displayValue: "31 / 50 used", valueColor: "#8A88A0", used: 31,  max: 50,  gradient: "linear-gradient(90deg, #7B2FFF 0%, #00D4C8 100%)" },
];

const PLATFORM_ICON: Record<PlatformKey, React.ElementType> = {
  ig: Camera, tk: Music2, tw: FaXTwitter, li: FaLinkedin, fb: FaFacebook, yt: Play,
};

const POSTS: RecentPost[] = [
  { thumb: "/icons/🌅.png", caption: "Morning routine for creators — aesthetic, calm, productive vibes ✨", platforms: ["ig", "tk", "yt"], tags: [{ label: "AI Video", color: "#B78FFF", bg: "rgba(123,47,255,0.15)" }, { label: "Live", color: "#22D46B", bg: "rgba(34,212,107,0.12)" }] },
  { thumb: "/icons/💸.png", caption: "Stop letting money stress run your life — Gen Z finance tips 💰", platforms: ["ig", "tw", "li"], tags: [{ label: "AI Written", color: "#7BB3FF", bg: "rgba(59,139,255,0.15)" }, { label: "Live", color: "#22D46B", bg: "rgba(34,212,107,0.12)" }] },
  { thumb: "/icons/🖥️.png", caption: "Futuristic desk setup — neon, minimal, productive. Which is yours?", platforms: ["ig", "tw"], tags: [{ label: "AI Image", color: "#22D4C8", bg: "rgba(34,212,200,0.12)" }, { label: "Scheduled", color: "#FF9D4A", bg: "rgba(255,157,74,0.15)" }] },
  { thumb: "/icons/🌿.png", caption: "Eco-friendly home office setup — bamboo, plants, minimal waste 🌱", platforms: ["ig", "fb"], tags: [{ label: "Draft", color: "#8A88A0", bg: "rgba(138,136,160,0.12)" }] },
];


function OverviewPage() {

  return (
    <div className="p-5 lg:p-6 flex flex-col gap-5 min-h-full" style={{ background: "#12121a" }}>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map(({ icon: Icon, iconSrc, label, value, sub, up, gradient }) => (
          <div key={label} className="rounded-xl overflow-hidden border border-border flex flex-col transition-all duration-200 hover:border-white/10 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]" style={{ background: "#1E1E2E" }}>
            <div style={{ height: 2, background: gradient, flexShrink: 0 }} />
            <div className="p-5 flex flex-col gap-2.5 flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {iconSrc ? <img src={iconSrc} alt={label} width={16} height={16} /> : Icon && <Icon className="size-4" style={{ color: "#f0eef8" }} />}
              <span style={{ fontSize: 13, fontFamily: "var(--font-sans)", color: "#8A88A0", fontWeight: 500 }}>{label}</span>
              <p style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: 36, color: "#f0eef8", lineHeight: 1 }}>{value}</p>
              <p className="text-[13px]" style={{ color: up ? "#22D46B" : "#8A88A0", fontFamily: "var(--font-sans)" }}>
                {up && "↑ "}{sub}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        <div className="rounded-xl border border-border p-5 flex flex-col gap-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]" style={{ background: "#1c1c28" }}>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>Quick Actions</p>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map(({ iconSrc, label, sub, href }) => (
              <Link
                key={label}
                href={href}
                className="rounded-lg p-5 flex flex-col items-center justify-center gap-3 border border-border transition-all duration-200 hover:border-white/15 hover:-translate-y-0.5 text-center"
                style={{ background: "#232330", minHeight: 120 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={iconSrc} alt={label} width={22} height={22} />
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#f0eef8" }}>{label}</p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>{sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border p-5 flex flex-col gap-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]" style={{ background: "#1c1c28" }}>
          <div className="flex items-center justify-between">
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>AI Credits Usage</p>
            <button className="text-xs transition-opacity hover:opacity-80 cursor-pointer" style={{ color: "#7B2FFF", fontFamily: "var(--font-sans)", fontWeight: 500 }}>Top up →</button>
          </div>
          <div className="flex flex-col gap-5">
            {CREDITS.map(({ label, emoji, displayValue, valueColor, used, max, gradient }) => (
              <div key={label}>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="flex items-center gap-1.5 text-[13px]" style={{ color: "#f0eef8", fontFamily: "var(--font-sans)", fontWeight: 500 }}>
                    <span>{emoji}</span>{label}
                  </span>
                  <span className="text-[13px]" style={{ color: valueColor, fontFamily: "var(--font-sans)", fontWeight: 500 }}>{displayValue}</span>
                </div>
                <ProgressBar value={used} max={max} gradient={gradient} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border p-5 flex flex-col gap-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]" style={{ background: "#1c1c28" }}>
          <div className="flex items-center justify-between">
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>Recent Posts</p>
          </div>
          <div className="flex flex-col">
            {POSTS.map(({ thumb, caption, platforms, tags }, i) => (
              <div key={i} className="flex items-start gap-3 py-3 rounded-lg px-2 -mx-2 transition-colors duration-150 hover:bg-white/3 cursor-pointer" style={{ borderBottom: i < POSTS.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                <div className="size-10 rounded-md border border-[#FFFFFF0F] shrink-0 flex items-center justify-center" style={{ background: "#252538" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb} alt="" width={18} height={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] leading-snug mb-2 line-clamp-1" style={{ color: "#f0eef8", fontFamily: "var(--font-sans)" }}>&ldquo;{caption}&rdquo;</p>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <div className="flex items-center gap-1 mr-0.5">
                      {platforms.map(p => { const Icon = PLATFORM_ICON[p]; return <Icon key={p} className="size-5" style={{ color: "#F0EEF8", background: '#252538', borderRadius: '4px', padding: '3px' }} />; })}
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

export default withPageTitle("Overview", OverviewPage);
