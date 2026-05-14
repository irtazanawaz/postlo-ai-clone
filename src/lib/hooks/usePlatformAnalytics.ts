import { useApiQuery } from "@/lib/api/useApi";
import type {
  AccountStat,
  PlatformsSummaryResponse,
} from "@/types/integration";

function formatValue(value: number): string | number {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value;
}

export function usePlatformAnalytics(enabled: boolean) {
  const { data, isLoading } = useApiQuery<PlatformsSummaryResponse>(
    enabled ? "/analytics/platforms/summary" : null,
  );

  function getStatsForPlatform(platformKey: string): AccountStat[] {
    if (!data) return [];
    const summary = data[platformKey];
    if (!summary) return [];
    return [
      { label: "Followers", value: formatValue(summary.followers) },
      { label: "Posts/Month", value: summary.postsPerMonth },
      { label: "Engagement", value: `${summary.engagementRate.toFixed(2)}%` },
    ];
  }

  return { isLoading, getStatsForPlatform };
}
