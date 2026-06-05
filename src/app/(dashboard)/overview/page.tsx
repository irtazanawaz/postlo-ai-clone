"use client";

import { useMemo, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Calendar, ChevronDown, Check } from "lucide-react";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { useOverview } from "@/lib/hooks/useOverview";
import { OVERVIEW_QUICK_ACTIONS } from "@/lib/constants";
import RecentPosts from "@/components/dashboard/overview/RecentPosts";
import AICreditsCard from "@/components/dashboard/overview/AICreditsCard";

const DATE_RANGE_OPTIONS = [
  { value: "7d",  label: "Last 7 Days" },
  { value: "30d", label: "Last 30 Days" },
  { value: "3m",  label: "Last 3 Months" },
  { value: "12m", label: "Last 12 Months" },
] as const;

type DateRange = (typeof DATE_RANGE_OPTIONS)[number]["value"];

function DateRangeDropdown({ value, onChange }: { value: DateRange; onChange: (v: DateRange) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = DATE_RANGE_OPTIONS.find((o) => o.value === value)!;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl cursor-pointer transition-all hover:opacity-90"
        style={{
          background: "var(--color-surface-800)",
          border: `1px solid ${open ? "color-mix(in srgb,var(--color-primary) 50%,transparent)" : "var(--color-border2)"}`,
          fontFamily: "var(--font-sans)",
        }}
      >
        <Calendar size={15} style={{ color: "var(--color-muted3)" }} />
        <span style={{ fontSize: 13, fontWeight: 500, color: "var(--color-off-white)" }}>
          Date Range: {selected.label}
        </span>
        <ChevronDown
          size={14}
          style={{
            color: "var(--color-muted3)",
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.2s",
          }}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-1.5 rounded-xl overflow-hidden z-50 min-w-full"
          style={{
            background: "var(--color-input-bg)",
            border: "1px solid var(--color-border2)",
            boxShadow: "var(--shadow-popover)",
          }}
        >
          {DATE_RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false); }}
              className="w-full whitespace-nowrap flex items-center justify-between px-4 py-2.5 text-[13px] cursor-pointer transition-colors hover:bg-(--hover-subtle)"
              style={{
                fontFamily: "var(--font-sans)",
                color: opt.value === value ? "var(--color-primary-soft)" : "var(--color-off-white)",
              }}
            >
              {opt.label}
              {opt.value === value && <Check size={13} style={{ color: "var(--color-primary-soft)" }} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const StatSkeleton = () => (
  <div
    className="rounded-xl overflow-hidden border border-border flex flex-col animate-pulse"
    style={{ background: "var(--color-surface-800)" }}
  >
    <div style={{ height: 2, background: "var(--color-border)" }} />
    <div className="p-6.5 flex flex-col gap-2.5">
      <div className="size-4 rounded bg-border2" />
      <div className="h-3 w-24 rounded bg-border2" />
      <div className="h-9 w-16 rounded bg-border2" />
      <div className="h-3 w-32 rounded bg-border2" />
    </div>
  </div>
);

function getFormattedDate() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const OverviewPage = () => {
  const dateStr = useMemo(() => getFormattedDate(), []);
  usePageTitle("Overview", dateStr);
  const [dateRange, setDateRange] = useState<DateRange>("30d");
  const { stats, credits, recentPosts, isLoading, isRecentPostsLoading } =
    useOverview(dateRange);

  return (
    <div
      className="p-5 lg:p-6 flex flex-col gap-5 min-h-full"
      style={{ background: "var(--color-dark2)" }}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 style={{ fontFamily: "var(--font-sans)", fontSize: 20, fontWeight: 500, lineHeight: 1.2 }}>
            Analytics Summary
          </h1>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--color-muted3)", marginTop: 3 }}>
            Analytics for {DATE_RANGE_OPTIONS.find((o) => o.value === dateRange)?.label}
          </p>
        </div>
        <DateRangeDropdown value={dateRange} onChange={setDateRange} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {isLoading
          ? Array.from({ length: 4 }, (_, i) => <StatSkeleton key={i} />)
          : stats.map(({ Icon, iconSrc, label, value, sub, up, gradient }) => (
              <div
                key={label}
                className="rounded-xl overflow-hidden border border-border flex flex-col transition-all duration-200 hover:border-border2 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
                style={{ background: "var(--color-surface-800)" }}
              >
                <div style={{ height: 2, background: gradient }} />
                <div className="p-5 flex flex-col gap-2.5 flex-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {iconSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={iconSrc} alt={label} width={16} height={16} className="icon-brand" />
                  ) : (
                    Icon && (
                      <Icon className="size-4" style={{ color: "var(--color-icon-default)" }} />
                    )
                  )}
                  <span
                    style={{
                      fontSize: 13,
                      fontFamily: "var(--font-sans)",
                      color: "var(--color-muted3)",
                      fontWeight: 500,
                    }}
                  >
                    {label}
                  </span>
                  <p
                    style={{
                      fontFamily: "var(--font-hero)",
                      fontWeight: 500,
                      fontSize: 36,
                      color: "var(--color-off-white)",
                      lineHeight: 1,
                    }}
                  >
                    {value}
                  </p>
                  <p
                    className="text-[13px]"
                    style={{
                      color: up ? "#22D46B" : "#22D46B",
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    {up && "↑ "}
                    {sub}
                  </p>
                </div>
              </div>
            ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
        <div
          className="rounded-xl border border-border p-5 flex flex-col gap-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
          style={{ background: "var(--color-dark3)" }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: 14,
              color: "var(--color-off-white)",
            }}
          >
            Quick Actions
          </p>
          <div className="grid grid-cols-2 gap-3">
            {OVERVIEW_QUICK_ACTIONS.map(({ icon: ActionIcon, label, sub, href }) => (
              <Link
                key={label}
                href={href}
                className="rounded-lg p-5 flex flex-col items-center justify-center gap-3 border border-border transition-all duration-200 hover:border-border2 hover:-translate-y-0.5 text-center"
                style={{ background: "var(--color-dark4)", minHeight: 120 }}
              >
                <ActionIcon className="size-5" style={{ color: "var(--color-icon-default)" }} />
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 600,
                      fontSize: 13,
                      color: "var(--color-off-white)",
                    }}
                  >
                    {label}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 11,
                      color: "var(--color-muted3)",
                    }}
                  >
                    {sub}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <AICreditsCard credits={credits} />

        <div className="2xl:block hidden">
          <RecentPosts posts={recentPosts} isLoading={isRecentPostsLoading} />
        </div>
      </div>
      <div className="2xl:hidden block">
        <RecentPosts posts={recentPosts} isLoading={isRecentPostsLoading} />
      </div>
    </div>
  );
};

export default OverviewPage;
