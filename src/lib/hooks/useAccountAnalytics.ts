import { useApiQuery } from "@/lib/api/useApi";
import type {
  AccountAnalyticsResponse,
  AccountStat,
} from "@/types/integration";

const SUPPORTED = ["facebook", "instagram", "pinterest"];

function isAnalyticsSupported(identifier: string) {
  const key = identifier.toLowerCase();
  return SUPPORTED.some((p) => key.includes(p));
}

function formatValue(value: number): string | number {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value;
}

export function useAccountAnalytics(
  integrationId: string,
  identifier: string,
): {
  stats: AccountStat[];
  isLoading: boolean;
  data: AccountAnalyticsResponse | null;
} {
  const supported = isAnalyticsSupported(identifier);

  const { data, isLoading } = useApiQuery<AccountAnalyticsResponse>(
    supported ? `/analytics/${integrationId}/summary` : null,
  );

  if (!supported || !data) {
    return { stats: [], isLoading: supported ? isLoading : false, data: null };
  }

  const stats: AccountStat[] = [
    { label: "Followers", value: formatValue(data.followers) },
    { label: "Posts/Month", value: data.postsPerMonth },
    { label: "Engagement", value: `${data.engagementRate.toFixed(2)}%` },
  ];

  return { stats, isLoading, data };
}
