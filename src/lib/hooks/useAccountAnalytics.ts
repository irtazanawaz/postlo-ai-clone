import { useApiQuery } from "@/lib/api/useApi";
import type { AccountAnalyticsResponse, AccountStat } from "@/types/integration";

const SUPPORTED = ["facebook", "instagram"];

function isAnalyticsSupported(identifier: string) {
  const key = identifier.toLowerCase();
  return SUPPORTED.some((p) => key.includes(p));
}

function formatValue(value: number | null, type: "number"): string | number | null {
  if (value === null || value === undefined) return null;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value;
}

function calculateEngagementRate(posts: AccountAnalyticsResponse["posts"], followers: number): number | null {
  if (!posts || posts.length === 0 || followers === 0) return null;
  
  const totalEngagement = posts.reduce((sum, post) => {
    return sum + (post.metrics.likes || 0) + (post.metrics.comments || 0);
  }, 0);
  
  const avgEngagement = totalEngagement / posts.length;
  return (avgEngagement / followers) * 100;
}

export function useAccountAnalytics(integrationId: string, identifier: string): {
  stats: AccountStat[];
  isLoading: boolean;
  data: AccountAnalyticsResponse | null;
} {
  const supported = isAnalyticsSupported(identifier);

  const { data, isLoading } = useApiQuery<AccountAnalyticsResponse>(
    supported ? `/analytics/${integrationId}/details` : null
  );

  if (!supported || !data) {
    return { stats: [], isLoading: supported ? isLoading : false, data: null };
  }

  const followers = data.metrics?.followers ?? data.account?.followers ?? 0;
  const mediaCount = data.metrics?.mediaCount ?? data.account?.mediaCount ?? 0;
  const engagementRate = calculateEngagementRate(data.posts, followers);

  const stats: AccountStat[] = [
    { label: "Followers", value: formatValue(followers, "number") },
    { label: "Posts", value: formatValue(mediaCount, "number") },
    { label: "Engagement", value: engagementRate !== null ? `${engagementRate.toFixed(1)}%` : null },
  ];

  return { stats, isLoading, data };
}
