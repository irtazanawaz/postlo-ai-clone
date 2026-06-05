import { useMemo } from "react";
import { usePublishPlatforms } from "./usePublishPlatforms";
import { PLATFORM_META } from "@/components/dashboard/accountCards";
import type React from "react";

export interface PreviewEntry {
  platformId: string;
  accountId: string;
  username: string;
  avatarUrl: string | null;
  label: string;
  Icon: React.ElementType;
  color: string;
}

export function usePostPreview(selectedAccounts: Record<string, Set<string>>) {
  const { platforms } = usePublishPlatforms();

  const accountMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of platforms) {
      for (const a of p.accounts) map.set(a.id, a.username);
    }
    return map;
  }, [platforms]);

  const boardByAccountId = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of platforms) {
      for (const a of p.accounts) {
        const board =
          a.board ??
          localStorage.getItem(`pinterest_board_${a.id}`) ??
          undefined;
        if (board) map.set(a.id, board);
      }
    }
    return map;
  }, [platforms]);

  const selectedIds = useMemo(
    () => Object.values(selectedAccounts).flatMap((s) => [...s]),
    [selectedAccounts],
  );

  const firstUsername = useMemo(
    () => (selectedIds[0] ? (accountMap.get(selectedIds[0]) ?? null) : null),
    [selectedIds, accountMap],
  );

  const extraCount = Math.max(0, selectedIds.length - 1);

  const previewAccounts = useMemo<PreviewEntry[]>(() => {
    const result: PreviewEntry[] = [];
    for (const [platformId, accountIdSet] of Object.entries(selectedAccounts)) {
      const platform = platforms.find((p) => p.id === platformId);
      if (!platform) continue;
      for (const accountId of accountIdSet) {
        const account = platform.accounts.find((a) => a.id === accountId);
        if (!account) continue;
        result.push({
          platformId,
          accountId,
          username: account.username,
          avatarUrl: account.avatarUrl ?? null,
          label: platform.label,
          Icon: platform.Icon,
          color: PLATFORM_META[platformId]?.color ?? "var(--color-primary)",
        });
      }
    }
    return result;
  }, [selectedAccounts, platforms]);

  return { platforms, firstUsername, extraCount, boardByAccountId, previewAccounts };
}
