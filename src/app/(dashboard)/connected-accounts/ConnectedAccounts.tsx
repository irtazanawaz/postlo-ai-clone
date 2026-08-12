"use client";

import { useState, useCallback } from "react";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { useApiQuery } from "@/lib/api/useApi";
import { useAuthStore } from "@/lib/stores/authStore";
import { usePlatformAnalytics } from "@/lib/hooks/usePlatformAnalytics";
import Empty from "@/components/ui/Empty";
import AccountCard from "@/components/dashboard/AccountCard";
import { mapIntegrationsToAccounts } from "@/components/dashboard/accountCards";
import type { Account, IntegrationsListResponse } from "@/types/integration";
import AddAccountDialog from "@/components/dashboard/AddAccountDialog";
import FacebookPageDialog from "@/components/dashboard/FacebookPageDialog";

interface PageSelection {
  tmpId: string;
  provider: string;
}

const ConnectedAccounts = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pageSelection, setPageSelection] = useState<PageSelection | null>(
    null,
  );
  const router = useRouter();

  const isReady = useAuthStore((s) => s.isReady);
  const { data, isLoading, mutate } = useApiQuery<IntegrationsListResponse>(
    isReady ? "/integrations/list" : null,
  );

  const accounts = data ? mapIntegrationsToAccounts(data.integrations) : [];
  const refresh = useCallback(() => {
    void mutate();
  }, [mutate]);

  const { isLoading: analyticsLoading, getStatsForPlatform } =
    usePlatformAnalytics(isReady);

  const handleViewAll = useCallback(
    (account: Account) => router.push(`/connected-accounts/${account.id}`),
    [router],
  );

  return (
    <div
      className="p-5 lg:p-6 h-full overflow-y-auto"
      style={{ background: "var(--color-dark2)" }}
    >
      <div className="flex items-center justify-end mb-5">
        <button
          onClick={() => setDialogOpen(true)}
          className="flex items-center gap-1 text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90"
          style={{
            fontFamily: "var(--font-sans)",
            padding: "8px 16px 7px",
            background: "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
            borderRadius: 9,
            color: "var(--color-on-primary)",
          }}
        >
          <Plus size={15} />
          Add Account
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-34 rounded-2xl animate-pulse"
              style={{ background: "var(--color-dark3)" }}
            />
          ))}
        </div>
      ) : accounts.length === 0 ? (
        <Empty
          title="No accounts connected"
          description='Click "Add Account" to connect your first platform.'
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {accounts.map((account) => (
            <AccountCard
              key={account.id}
              account={account}
              onViewAll={handleViewAll}
              onRefresh={refresh}
              platformStats={getStatsForPlatform(account.id)}
              statsLoading={analyticsLoading}
            />
          ))}
        </div>
      )}

      <AddAccountDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConnected={refresh}
        onPageSelection={(tmpId, provider) =>
          setPageSelection({ tmpId, provider })
        }
      />

      <FacebookPageDialog
        open={pageSelection !== null}
        tmpId={pageSelection?.tmpId ?? ""}
        provider={pageSelection?.provider ?? ""}
        onClose={() => setPageSelection(null)}
        onConnected={() => {
          setPageSelection(null);
          refresh();
        }}
      />
    </div>
  );
};

export default withPageTitle(
  "Connected Accounts",
  ConnectedAccounts,
  "Manage platform connections",
);
