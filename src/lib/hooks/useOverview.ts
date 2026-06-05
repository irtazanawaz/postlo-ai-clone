import { useMemo } from "react";
import { Eye, Megaphone, Sparkles } from "lucide-react";
import { useApiQuery } from "@/lib/api/useApi";
import { MdOutlineAnalytics } from "react-icons/md";
import { useAuthStore } from "@/lib/stores/authStore";
import type {
  OverviewResponse,
  StatItem,
  CreditItem,
  PlatformKey,
  RecentPostItem,
  RecentPostsResponse,
} from "@/types/overview";

const formatReach = (n: number) => {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);
};

const toStats = (data: OverviewResponse | undefined): StatItem[] => {
  const pct = data?.postsThisMonth?.percentFromLastMonth ?? null;
  return [
    {
      Icon: Megaphone,
      iconSrc: undefined,
      label: "Posts This Month",
      value:
        data?.postsThisMonth?.count != null
          ? String(data.postsThisMonth.count)
          : "—",
      sub: pct != null ? `${pct}% vs last month` : "No data yet",
      up: pct != null ? pct > 0 : null,
      gradient: "var(--color-primary)",
    },
    {
      Icon: Sparkles,
      iconSrc: undefined,
      label: "AI Generations",
      value:
        data?.aiGenerations?.total != null
          ? String(data.aiGenerations.total)
          : "—",
      sub: data?.aiGenerations
        ? (["writing", "images", "videos"] as const)
            .filter(
              (k) => (data.aiGenerations as Record<string, number>)[k] > 0,
            )
            .map((k) => k.charAt(0).toUpperCase() + k.slice(1))
            .join(" · ") || "Posts · Images · Videos"
        : "Posts · Images · Videos",
      up: null,
      gradient: "#00D4C8",
    },
    {
      Icon: Eye,
      iconSrc: undefined,
      label: "Total Reach",
      value: data?.reach != null ? formatReach(data.reach) : "—",
      sub: data?.reach != null ? "Total reach" : "No data yet",
      up: null,
      gradient: "#FF6B4A",
    },
    {
      Icon: MdOutlineAnalytics,
      iconSrc: undefined,
      label: "Avg Engagement",
      value: data?.engagement != null ? `${data.engagement}%` : "—",
      sub: data?.engagement != null ? "Avg engagement" : "No data yet",
      up: data?.engagement != null ? true : null,
      gradient: "#22D46B",
    },
  ];
};

const toCredits = (data: OverviewResponse | undefined): CreditItem[] => {
  const video = data?.aiCredits?.video;
  return [
    {
      label: "Post Writing",
      emoji: "✍️ ",
      displayValue:
        data?.aiCredits?.writing != null
          ? String(data.aiCredits.writing)
          : "Unlimited",
      valueColor: "#00D4C8",
      used: 100,
      max: 100,
      gradient: "linear-gradient(90deg,#00D4C8,#3B8BFF)",
    },
    {
      label: "Image Generation",
      emoji: "🎨",
      displayValue:
        data?.aiCredits?.image != null
          ? String(data.aiCredits.image)
          : "Unlimited",
      valueColor: "#00D4C8",
      used: 100,
      max: 100,
      gradient: "linear-gradient(90deg,#FF6B4A,#F5C542)",
    },
    {
      label: "Video Credits",
      emoji: "🎬",
      displayValue: video ? `${video.used} / ${video.max} used` : "—",
      valueColor: "#8A88A0",
      used: video?.used ?? 0,
      max: video?.max ?? 50,
      gradient: "linear-gradient(90deg,var(--color-primary),#00D4C8)",
    },
  ];
};

const toPlatform = (providerIdentifier: string): PlatformKey | null => {
  const p = providerIdentifier.toLowerCase();
  if (p.includes("instagram")) return "ig";
  if (p.includes("tiktok")) return "tk";
  if (p.includes("twitter") || p === "x") return "tw";
  if (p.includes("linkedin")) return "li";
  if (p.includes("facebook")) return "fb";
  if (p.includes("youtube")) return "yt";
  if (p.includes("pinterest")) return "pt";
  return null;
};

const toStateTag = (state: string): RecentPostItem["tags"][number] | null => {
  const s = state.toUpperCase();
  if (s === "PUBLISHED")
    return { label: "Live", color: "#22D46B", bg: "#22D46B1F" };
  if (s === "QUEUE")
    return { label: "Scheduled", color: "#3B8BFF", bg: "#3B8BFF1F" };
  return null;
};

const toApiTag = (label: string): RecentPostItem["tags"][number] => {
  const normalized = label.trim().toLowerCase();
  if (
    normalized === "ai image" ||
    normalized === "ai written" ||
    normalized === "ai video"
  ) {
    return {
      label,
      color: "#00D4C8",
      bg: "#00D4C81A",
      border: "1px solid #00D4C833",
    };
  }
  if (normalized === "live") {
    return { label: "Live", color: "#22D46B", bg: "#22D46B1F" };
  }
  if (normalized === "draft") {
    return { label: "Draft", color: "#8A88A0", bg: "#5A587033" };
  }
  return { label, color: "#8A88A0", bg: "#5A587033" };
};

const toAiKindTags = (
  aiKinds: Array<"ai_writing" | "ai_image" | "ai_video"> | undefined,
): RecentPostItem["tags"] => {
  if (!aiKinds || aiKinds.length === 0) return [];

  const tagMap: Record<string, RecentPostItem["tags"][number]> = {
    ai_writing: {
      label: "AI Written",
      color: "#00D4C8",
      bg: "#00D4C81A",
      border: "1px solid #00D4C833",
    },
    ai_image: {
      label: "AI Image",
      color: "#00D4C8",
      bg: "#00D4C81A",
      border: "1px solid #00D4C833",
    },
    ai_video: {
      label: "AI Video",
      color: "#00D4C8",
      bg: "#00D4C81A",
      border: "1px solid #00D4C833",
    },
  };

  return aiKinds.map((kind) => tagMap[kind]).filter(Boolean);
};

const toRecentPosts = (
  data: RecentPostsResponse | undefined,
): RecentPostItem[] => {
  if (!data?.posts?.length) return [];
  return data.posts.map((post) => {
    const platform = toPlatform(post.integration.providerIdentifier);
    const stateTag = toStateTag(post.state);
    const aiTags = toAiKindTags(post.aiKinds);
    const allTags = [
      ...aiTags,
      ...(stateTag ? [stateTag] : []),
      ...(post.tags && post.tags.length > 0
        ? post.tags.map((tag) => toApiTag(tag.name))
        : []),
    ];

    return {
      id: post.id,
      caption: post.title || "Untitled post",
      platforms: platform ? [platform] : [],
      tags: allTags,
      href: post.releaseURL,
      aiKinds: post.aiKinds,
    };
  });
};

export const useOverview = (dateRange: string = "30d") => {
  const isReady = useAuthStore((s) => s.isReady);
  const { data, isLoading } = useApiQuery<OverviewResponse>(
    isReady ? `/overview?dateRange=${dateRange}` : null,
    undefined,
    { refreshInterval: 60_000 },
  );
  const { data: recentPostsData, isLoading: isRecentPostsLoading } =
    useApiQuery<RecentPostsResponse>(
      isReady ? "/overview/recent-posts?filter=active" : null,
      undefined,
      { refreshInterval: 60_000 },
    );

  const stats = useMemo(() => toStats(data), [data]);
  const credits = useMemo(() => toCredits(data), [data]);
  const recentPosts = useMemo(
    () => toRecentPosts(recentPostsData),
    [recentPostsData],
  );

  return { stats, credits, recentPosts, isLoading, isRecentPostsLoading };
};
