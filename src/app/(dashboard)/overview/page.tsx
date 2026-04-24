"use client";

import { useMemo } from "react";
import Link from "next/link";
import ProgressBar from "@/components/ui/ProgressBar";
import Empty from "@/components/ui/Empty";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { useOverview } from "@/lib/hooks/useOverview";
import { OVERVIEW_QUICK_ACTIONS, PLATFORM_ICON } from "@/lib/constants";

const StatSkeleton = () => (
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

function getFormattedDate() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
}

const OverviewPage = () => {
  const dateStr = useMemo(() => getFormattedDate(), []);
  usePageTitle("Overview", dateStr);
  const { stats, credits, recentPosts, isLoading, isRecentPostsLoading } = useOverview();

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
                <p className="text-[13px]" style={{ color: up ? "#22D46B" : "#22D46B", fontFamily: "var(--font-sans)" }}>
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
            {OVERVIEW_QUICK_ACTIONS.map(({ iconSrc, label, sub, href }) => (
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
          <div className="flex items-center justify-between">
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>Recent Posts</p>
            <button className="text-xs transition-opacity hover:opacity-80 cursor-pointer" style={{ color: "#7B2FFF", fontFamily: "var(--font-sans)", fontWeight: 500 }}>View All</button>
          </div>
          <div className="flex flex-col">
            {(isRecentPostsLoading ? [] : recentPosts).map(({ id, thumb, caption, platforms, tags }, i) => (
              <div key={id}
                className="flex items-start gap-3 py-3 rounded-lg px-2 -mx-2 transition-colors duration-150 hover:bg-white/3 cursor-pointer"
                style={{ borderBottom: i < recentPosts.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                <div className="size-10 rounded-md border border-[#FFFFFF0F] shrink-0 flex items-center justify-center" style={{ background: "#252538" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {/* <img src={thumb} alt="" width={18} height={18} className="size-full object-cover rounded-md" /> */}
                  {platforms.map(p => {
                    const Icon = PLATFORM_ICON[p];
                    return <Icon key={p} className="size-5" style={{ color: "#F0EEF8", background: "#252538", borderRadius: "4px" }} />;
                  })}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] leading-snug mb-2 line-clamp-2" style={{ color: "#f0eef8", fontFamily: "var(--font-sans)" }}>&ldquo;{caption}&rdquo;</p>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <div className="flex items-center gap-1 mr-0.5">
                      {platforms.map(p => {
                        const Icon = PLATFORM_ICON[p];
                        return <Icon key={p} className="size-5" style={{ color: "#F0EEF8", background: "#252538", borderRadius: "4px", padding: "3px" }} />;
                      })}
                    </div>
                    {tags.map(({ label, color, bg, border }) => (
                      <span
                        key={label}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                        style={{ color, background: bg, border, fontFamily: "var(--font-sans)" }}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {!isRecentPostsLoading && recentPosts.length === 0 && (
              <Empty
                title="No recent posts yet."
                description="Your latest published or scheduled posts will appear here."
                py="py-8"
              />
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default OverviewPage;
