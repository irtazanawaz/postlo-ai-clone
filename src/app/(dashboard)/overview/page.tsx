"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Camera, Eye, Megaphone, Music2, Play, Sparkles } from "lucide-react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import ProgressBar from "@/components/ui/ProgressBar";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { useApiQuery } from "@/lib/api/useApi";

// ─── Types ────────────────────────────────────────────────────────────────────

interface OverviewResponse {
  postsThisMonth: { count: number; percentFromLastMonth: number } | null;
  aiGenerations:  { images: number; videos: number; writing: number; total: number } | null;
  reach:          number | null;
  engagement:     number | null;
  aiCredits:      {
    writing: number | null;
    image:   number | null;
    video:   { used: number; max: number } | null;
  } | null;
}

type PlatformKey = "ig" | "tk" | "tw" | "li" | "fb" | "yt";

// ─── Static data ──────────────────────────────────────────────────────────────

const QUICK_ACTIONS = [
  { iconSrc: "/icons/✏️.png",            label: "New Post",  sub: "Write & publish",   href: "/create-post"      },
  { iconSrc: "/icons/✍️.png",            label: "AI Write",  sub: "GPT-4 powered",     href: "/ai-post-writer"   },
  { iconSrc: "/icons/imgepost-icon.png", label: "AI Image",  sub: "Generate visuals",  href: "/ai-image-studio"  },
  { iconSrc: "/icons/vedio-icon.png",    label: "AI Video",  sub: "Prompt to video",   href: "/ai-video-generator" },
];

const PLATFORM_ICON: Record<PlatformKey, React.ElementType> = {
  ig: Camera, tk: Music2, tw: FaXTwitter, li: FaLinkedin, fb: FaFacebook, yt: Play,
};

const RECENT_POSTS = [
  { thumb: "/icons/🌅.png", caption: "Morning routine for creators — aesthetic, calm, productive vibes ✨",   platforms: ["ig", "tk", "yt"] as PlatformKey[], tags: [{ label: "AI Video",   color: "#B78FFF", bg: "rgba(123,47,255,0.15)"  }, { label: "Live",      color: "#22D46B", bg: "rgba(34,212,107,0.12)"  }] },
  { thumb: "/icons/💸.png", caption: "Stop letting money stress run your life — Gen Z finance tips 💰",       platforms: ["ig", "tw", "li"] as PlatformKey[], tags: [{ label: "AI Written", color: "#7BB3FF", bg: "rgba(59,139,255,0.15)"  }, { label: "Live",      color: "#22D46B", bg: "rgba(34,212,107,0.12)"  }] },
  { thumb: "/icons/🖥️.png", caption: "Futuristic desk setup — neon, minimal, productive. Which is yours?",   platforms: ["ig", "tw"]       as PlatformKey[], tags: [{ label: "AI Image",  color: "#22D4C8", bg: "rgba(34,212,200,0.12)"  }, { label: "Scheduled", color: "#FF9D4A", bg: "rgba(255,157,74,0.15)"  }] },
  { thumb: "/icons/🌿.png", caption: "Eco-friendly home office setup — bamboo, plants, minimal waste 🌱",     platforms: ["ig", "fb"]       as PlatformKey[], tags: [{ label: "Draft",     color: "#8A88A0", bg: "rgba(138,136,160,0.12)" }] },
];

// ─── Data transform ───────────────────────────────────────────────────────────

function formatReach(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);
}

function buildStats(data: OverviewResponse | undefined) {
  const pct = data?.postsThisMonth?.percentFromLastMonth ?? null;

  return [
    {
      Icon: Megaphone, iconSrc: undefined,
      label: "Posts This Month",
      value: data?.postsThisMonth?.count != null ? String(data.postsThisMonth.count) : "—",
      sub:   pct != null ? `${pct}% vs last month` : "No data yet",
      up:    pct != null ? pct > 0 : null,
      gradient: "#7B2FFF",
    },
    {
      Icon: Sparkles, iconSrc: undefined,
      label: "AI Generations",
      value: data?.aiGenerations?.total != null ? String(data.aiGenerations.total) : "—",
      sub:   data?.aiGenerations
        ? ["writing", "images", "videos"]
            .filter(k => (data.aiGenerations as Record<string, number>)[k] > 0)
            .map(k => k.charAt(0).toUpperCase() + k.slice(1))
            .join(" · ") || "Posts · Images · Videos"
        : "Posts · Images · Videos",
      up: null,
      gradient: "#00D4C8",
    },
    {
      Icon: Eye, iconSrc: undefined,
      label: "Total Reach",
      value: data?.reach != null ? formatReach(data.reach) : "—",
      sub:   data?.reach != null ? "Total reach" : "No data yet",
      up:    null,
      gradient: "#FF6B4A",
    },
    {
      Icon: undefined, iconSrc: "/icons/📈.png",
      label: "Avg Engagement",
      value: data?.engagement != null ? `${data.engagement}%` : "—",
      sub:   data?.engagement != null ? "Avg engagement" : "No data yet",
      up:    data?.engagement != null ? true : null,
      gradient: "#22D46B",
    },
  ];
}

function buildCredits(data: OverviewResponse | undefined) {
  const video = data?.aiCredits?.video;
  return [
    {
      label: "Post Writing",     emoji: "✍️ ",
      displayValue: data?.aiCredits?.writing != null ? String(data.aiCredits.writing) : "Unlimited",
      valueColor: "#00D4C8", used: 100, max: 100,
      gradient: "linear-gradient(90deg,#00D4C8,#3B8BFF)",
    },
    {
      label: "Image Generation", emoji: "🎨",
      displayValue: data?.aiCredits?.image != null ? String(data.aiCredits.image) : "Unlimited",
      valueColor: "#00D4C8", used: 100, max: 100,
      gradient: "linear-gradient(90deg,#FF6B4A,#F5C542)",
    },
    {
      label: "Video Credits",    emoji: "🎬",
      displayValue: video ? `${video.used} / ${video.max} used` : "—",
      valueColor: "#8A88A0", used: video?.used ?? 0, max: video?.max ?? 50,
      gradient: "linear-gradient(90deg,#7B2FFF,#00D4C8)",
    },
  ];
}


function StatSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden border border-border flex flex-col animate-pulse" style={{ background: "#1E1E2E" }}>
      <div style={{ height: 2, background: "rgba(255,255,255,0.06)" }} />
      <div className="p-5 flex flex-col gap-2.5">
        <div className="size-4 rounded bg-white/10" />
        <div className="h-3 w-24 rounded bg-white/10" />
        <div className="h-9 w-16 rounded bg-white/10" />
        <div className="h-3 w-32 rounded bg-white/10" />
      </div>
    </div>
  );
}


function OverviewPage() {
  const { data, isLoading } = useApiQuery<OverviewResponse>("/overview");

  const stats   = useMemo(() => buildStats(data),   [data]);
  const credits = useMemo(() => buildCredits(data), [data]);

  return (
    <div className="p-5 lg:p-6 flex flex-col gap-5 min-h-full" style={{ background: "#12121a" }}>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {isLoading
          ? Array.from({ length: 4 }, (_, i) => <StatSkeleton key={i} />)
          : stats.map(({ Icon, iconSrc, label, value, sub, up, gradient }) => (
            <div key={label} className="rounded-xl overflow-hidden border border-border flex flex-col transition-all duration-200 hover:border-white/10 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]" style={{ background: "#1E1E2E" }}>
              <div style={{ height: 2, background: gradient }} />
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
          ))
        }
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        <div className="rounded-xl border border-border p-5 flex flex-col gap-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]" style={{ background: "#1c1c28" }}>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>Quick Actions</p>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map(({ iconSrc, label, sub, href }) => (
              <Link key={label} href={href}
                className="rounded-lg p-5 flex flex-col items-center justify-center gap-3 border border-border transition-all duration-200 hover:border-white/15 hover:-translate-y-0.5 text-center"
                style={{ background: "#232330", minHeight: 120 }}>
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

        <div className="relative rounded-xl border border-border p-5 flex flex-col gap-4 overflow-hidden" style={{ background: "#1c1c28" }}>
          <div className="flex items-center justify-between">
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>AI Credits Usage</p>
            <button className="text-xs transition-opacity hover:opacity-80 cursor-pointer" style={{ color: "#7B2FFF", fontFamily: "var(--font-sans)", fontWeight: 500 }}>Top up →</button>
          </div>
          <div className="flex flex-col gap-5">
            {credits.map(({ label, emoji, displayValue, valueColor, used, max, gradient }) => (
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
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl" style={{ backdropFilter: "blur(2px)", background: "rgba(18,18,26,0.55)" }}>
            <span className="text-xl" style={{ fontFamily: "var(--font-sans)", fontWeight: 700, color: "#f0eef8" }}>Coming Soon</span>
          </div>
        </div>

        <div className="rounded-xl border border-border p-5 flex flex-col gap-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]" style={{ background: "#1c1c28" }}>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>Recent Posts</p>
          <div className="flex flex-col">
            {RECENT_POSTS.map(({ thumb, caption, platforms, tags }, i) => (
              <div key={i}
                className="flex items-start gap-3 py-3 rounded-lg px-2 -mx-2 transition-colors duration-150 hover:bg-white/3 cursor-pointer"
                style={{ borderBottom: i < RECENT_POSTS.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                <div className="size-10 rounded-md border border-[#FFFFFF0F] shrink-0 flex items-center justify-center" style={{ background: "#252538" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb} alt="" width={18} height={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] leading-snug mb-2 line-clamp-1" style={{ color: "#f0eef8", fontFamily: "var(--font-sans)" }}>&ldquo;{caption}&rdquo;</p>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <div className="flex items-center gap-1 mr-0.5">
                      {platforms.map(p => {
                        const Icon = PLATFORM_ICON[p];
                        return <Icon key={p} className="size-5" style={{ color: "#F0EEF8", background: "#252538", borderRadius: "4px", padding: "3px" }} />;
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

export default withPageTitle("Overview", OverviewPage);
