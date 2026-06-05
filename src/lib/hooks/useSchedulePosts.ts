import { useApiQuery } from "@/lib/api/useApi";
import { useAuthStore } from "@/lib/stores/authStore";
import { PLATFORM_META } from "@/components/dashboard/accountCards";
import type { ScheduledPost } from "@/components/dashboard/ScheduleCalendar";
import type { UpcomingPost } from "@/components/dashboard/UpcomingSidebar";
import type { ApiPost, ScheduledPostsResponse } from "@/types/posts";

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function getGridRange(year: number, month: number) {
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();
  const prevYear = month === 0 ? year - 1 : year;
  const prevMonth = month === 0 ? 11 : month - 1;

  const start = new Date(prevYear, prevMonth, daysInPrev - firstDow + 1);
  start.setHours(0, 0, 0, 0);

  const trailingDays = (7 - ((firstDow + daysInMonth) % 7)) % 7;
  const end = new Date(year, month + 1, trailingDays === 0 ? 0 : trailingDays);
  end.setHours(23, 59, 59, 999);

  return { startDate: start.toISOString(), endDate: end.toISOString() };
}

function toLocalDateStr(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatUpcomingDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diffDays = Math.round(
    (targetStart.getTime() - todayStart.getTime()) / 86400000,
  );

  const h = d.getHours();
  const m = d.getMinutes();
  const minStr = m > 0 ? `:${String(m).padStart(2, "0")}` : "";
  const timeStr =
    h === 0
      ? `12${minStr}AM`
      : h < 12
        ? `${h}${minStr}AM`
        : h === 12
          ? `12${minStr}PM`
          : `${h - 12}${minStr}PM`;

  if (diffDays === 0) return `Today ${timeStr}`;
  if (diffDays === 1) return `Tomorrow ${timeStr}`;

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${months[d.getMonth()]} ${d.getDate()} ${timeStr}`;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "").trim();
}

function toSidebarPlatform(providerIdentifier: string): string {
  const normalized = providerIdentifier
    .replace(/-standalone$/, "")
    .replace(/-page$/, "");
  if (normalized === "x") return "twitter";
  return normalized;
}

const STATE_TO_TYPE: Record<string, ScheduledPost["type"]> = {
  QUEUE: "scheduled",
  DRAFT: "draft",
  PUBLISHED: "published",
  ERROR: "error",
};

const STATE_COLORS: Partial<Record<string, { color: string; dot: string }>> = {
  PUBLISHED: { color: "rgba(34,212,107,0.18)", dot: "#22D46B" },
  ERROR: { color: "rgba(239,68,68,0.18)", dot: "#EF4444" },
};

function apiPostToCalendar(post: ApiPost): ScheduledPost {
  const meta = PLATFORM_META[post.integration.providerIdentifier];
  const hex = meta?.color ?? "var(--color-primary)";
  const stateOverride = STATE_COLORS[post.state];
  const content = stripHtml(post.content);
  const label = meta?.label ?? post.integration.name;
  return {
    id: post.id,
    date: toLocalDateStr(post.publishDate),
    label,
    title: `${label} — ${content.slice(0, 55) || "No content"}`,
    type: STATE_TO_TYPE[post.state] ?? "scheduled",
    color: stateOverride?.color ?? hexToRgba(hex, 0.25),
    dot: stateOverride?.dot ?? hex,
  };
}

function apiPostToUpcoming(post: ApiPost): UpcomingPost {
  const meta = PLATFORM_META[post.integration.providerIdentifier];
  const content = stripHtml(post.content);
  return {
    id: post.id,
    dateLabel: formatUpcomingDate(post.publishDate),
    platform: toSidebarPlatform(post.integration.providerIdentifier),
    title: `${meta?.label ?? post.integration.name} — ${content.slice(0, 60) || "No content"}`,
    type: STATE_TO_TYPE[post.state] ?? "scheduled",
  };
}

export function useSchedulePosts(year: number, month: number) {
  const isReady = useAuthStore((s) => s.isReady);
  const { startDate, endDate } = getGridRange(year, month);

  const params = new URLSearchParams({
    display: "month",
    customer: "",
    startDate,
    endDate,
  });
  const url = isReady ? `/posts?${params.toString()}` : null;

  const { data, isLoading } = useApiQuery<ScheduledPostsResponse>(
    url,
    undefined,
    { refreshInterval: 60_000 },
  );

  const posts = data?.posts ?? [];
  const now = new Date();

  const upcomingPosts = posts
    .filter((p) => new Date(p.publishDate) >= now)
    .sort(
      (a, b) =>
        new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime(),
    )
    .slice(0, 10)
    .map(apiPostToUpcoming);

  return {
    calendarPosts: posts.map(apiPostToCalendar),
    upcomingPosts,
    isLoading: isReady ? isLoading : true,
    postById: new Map(posts.map((p) => [p.id, p])),
  };
}
