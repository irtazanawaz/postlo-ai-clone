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
  { value: "7d", label: "Last 7 Days" },
  { value: "30d", label: "Last 30 Days" },
  { value: "3m", label: "Last 3 Months" },
  { value: "12m", label: "Last 12 Months" },
] as const;

type DateRange = (typeof DATE_RANGE_OPTIONS)[number]["value"];

function DateRangeDropdown({
  value,
  onChange,
}: {
  value: DateRange;
  onChange: (v: DateRange) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = DATE_RANGE_OPTIONS.find((o) => o.value === value)!;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl cursor-pointer transition-all hover:opacity-90 bg-surface-800 font-sans border"
        style={{
          borderColor: open
            ? "color-mix(in srgb,var(--color-primary) 50%,transparent)"
            : "var(--color-border2)",
        }}
      >
        <Calendar size={15} className="text-muted3" />
        <span className="text-[13px] font-medium text-off-white">
          Date Range: {selected.label}
        </span>
        <ChevronDown
          size={14}
          className={`text-muted3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 rounded-xl overflow-hidden z-50 min-w-full bg-input-bg border border-border2 shadow-[var(--shadow-popover)]">
          {DATE_RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`w-full whitespace-nowrap flex items-center justify-between px-4 py-2.5 text-[13px] cursor-pointer transition-colors hover:bg-(--hover-subtle) font-sans ${opt.value === value ? "text-primary-soft" : "text-off-white"}`}
            >
              {opt.label}
              {opt.value === value && (
                <Check size={13} className="text-primary-soft" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const StatSkeleton = () => (
  <div className="rounded-xl overflow-hidden border border-border flex flex-col animate-pulse bg-surface-800">
    <div className="h-0.5 bg-border" />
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
    <div className="p-5 lg:p-6 flex flex-col gap-5 min-h-full bg-dark2">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-sans text-[20px] font-medium leading-[1.2]">
            Analytics Summary
          </h1>
          <p className="font-sans text-xs text-muted3 mt-[3px]">
            Analytics for{" "}
            {DATE_RANGE_OPTIONS.find((o) => o.value === dateRange)?.label}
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
                className="rounded-xl overflow-hidden border border-border flex flex-col transition-all duration-200 hover:border-border2 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)] bg-surface-800"
              >
                <div className="h-0.5" style={{ background: gradient }} />
                <div className="p-5 flex flex-col gap-2.5 flex-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {iconSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={iconSrc}
                      alt={label}
                      width={16}
                      height={16}
                      className="icon-brand"
                    />
                  ) : (
                    Icon && <Icon className="size-4 text-icon-default" />
                  )}
                  <span className="text-[13px] font-sans text-muted3 font-medium">
                    {label}
                  </span>
                  <p className="[font-family:var(--font-hero)] font-medium text-[36px] text-off-white leading-none">
                    {value}
                  </p>
                  <p className="text-[13px] font-sans text-green">
                    {up && "↑ "}
                    {sub}
                  </p>
                </div>
              </div>
            ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border p-5 flex flex-col gap-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)] bg-dark3">
          <p className="font-sans font-semibold text-sm text-off-white">
            Quick Actions
          </p>
          <div className="grid grid-cols-2 gap-3">
            {OVERVIEW_QUICK_ACTIONS.map(
              ({ icon: ActionIcon, label, sub, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="rounded-lg p-5 flex flex-col items-center justify-center gap-3 border border-border transition-all duration-200 hover:border-border2 hover:-translate-y-0.5 text-center bg-dark4 min-h-[120px]"
                >
                  <ActionIcon className="size-5 text-icon-default" />
                  <div>
                    <p className="font-sans font-semibold text-[13px] text-off-white">
                      {label}
                    </p>
                    <p className="font-sans text-[11px] text-muted3">{sub}</p>
                  </div>
                </Link>
              ),
            )}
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
