import { useApiQuery } from "@/lib/api/useApi";
import { useAuthStore } from "@/lib/stores/authStore";
import { PLATFORM_META } from "@/components/dashboard/accountCards";
import type {
  IntegrationsListResponse,
  Integration,
} from "@/types/integration";
import type { PlatformEntry } from "@/components/dashboard/PublishToAccounts";

export function usePublishPlatforms(): {
  platforms: PlatformEntry[];
  isLoading: boolean;
} {
  const isReady = useAuthStore((s) => s.isReady);
  const { data, isLoading } = useApiQuery<IntegrationsListResponse>(
    isReady ? "/integrations/list" : null,
    undefined,
    { refreshInterval: 300_000 },
  );

  if (!data) {
    return { platforms: [], isLoading: isReady ? isLoading : true };
  }

  const groups = new Map<string, Integration[]>();
  for (const item of data.integrations) {
    if (item.disabled) continue;
    groups.set(item.identifier, [...(groups.get(item.identifier) ?? []), item]);
  }

  const platforms: PlatformEntry[] = Array.from(groups.entries())
    .filter(([id]) => Boolean(PLATFORM_META[id]))
    .map(([id, items]) => {
      const meta = PLATFORM_META[id];
      return {
        id,
        label: meta.label,
        Icon: meta.Icon,
        accounts: items.map((item) => ({
          id: item.id,
          username: item.name,
          avatarUrl: item.picture,
          board: item.identifier === "pinterest"
            ? (item.internalId ?? item.board)
            : item.board,
        })),
      };
    });

  return { platforms, isLoading: false };
}
