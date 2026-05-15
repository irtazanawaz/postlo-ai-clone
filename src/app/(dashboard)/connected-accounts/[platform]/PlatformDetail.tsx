"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useApiQuery } from "@/lib/api/useApi";
import { useAuthStore } from "@/lib/stores/authStore";
import { useBackButton } from "@/lib/hooks/useBackButton";
import { mapIntegrationsToAccounts } from "@/components/dashboard/accountCards";
import SubAccountCard from "@/components/dashboard/SubAccountCard";
import Empty from "@/components/ui/Empty";
import type { IntegrationsListResponse } from "@/types/integration";

interface Props {
  platform: string;
}

export default function PlatformDetail({ platform }: Props) {
  const router = useRouter();
  const isReady = useAuthStore((s) => s.isReady);
  const { data, isLoading, mutate } = useApiQuery<IntegrationsListResponse>(
    isReady ? "/integrations/list" : null,
  );

  const accounts = data ? mapIntegrationsToAccounts(data.integrations) : [];
  const account = accounts.find((a) => a.id === platform) ?? null;
  const refresh = useCallback(() => {
    void mutate();
  }, [mutate]);

  useBackButton(() => router.push("/connected-accounts"));

  return (
    <div
      className="p-6 h-full overflow-y-auto"
      style={{ background: "var(--color-dark2)" }}
    >
      <div className="mb-5 flex items-center gap-3">
        {account && (
          <>
            <account.Icon size={22} color="var(--color-off-white)" />
            <h1
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 20,
                fontWeight: 700,
                color: "var(--color-off-white)",
              }}
            >
              {account.platform}
            </h1>
          </>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-2xl animate-pulse"
              style={{ background: "var(--color-dark3)" }}
            />
          ))}
        </div>
      ) : !account ? (
        <Empty
          title="Platform not found"
          description="This platform has no connected accounts."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {account.subAccounts.map((sub) => (
            <SubAccountCard
              key={sub.id}
              sub={sub}
              accentColor={account.accentColor}
              onRefresh={refresh}
            />
          ))}
        </div>
      )}
    </div>
  );
}
