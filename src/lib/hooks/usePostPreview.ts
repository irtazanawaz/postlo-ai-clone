import { useMemo } from "react";
import { usePublishPlatforms } from "./usePublishPlatforms";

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

  return { platforms, firstUsername, extraCount, boardByAccountId };
}
