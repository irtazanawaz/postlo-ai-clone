"use client";

import { useState, useCallback } from "react";
import { Plus } from "lucide-react";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { useBackButton } from "@/lib/hooks/useBackButton";
import { useApiQuery } from "@/lib/api/useApi";
import { useAuthStore } from "@/lib/stores/authStore";
import Empty from "@/components/ui/Empty";
import AccountCard from "@/components/dashboard/AccountCard";
import SubAccountCard from "@/components/dashboard/SubAccountCard";
import { mapIntegrationsToAccounts } from "@/components/dashboard/accountCards";
import type { Account, IntegrationsListResponse } from "@/types/integration";
import AddAccountDialog from "./AddAccountDialog";

interface PlatformDetailViewProps {
  account: Account;
  onBack: () => void;
  onRefresh: () => void;
}

function PlatformDetailView({ account, onBack, onRefresh }: PlatformDetailViewProps) {
  const { Icon, platform, subAccounts, accentColor } = account;
  useBackButton(onBack);

  return (
    <div className="p-5 h-full overflow-y-auto" style={{ background: "#12121a" }}>
      <div className="mb-4 flex items-center gap-3">
        <Icon size={22} color="#F0EEF8" />
        <h1 style={{ fontFamily: "var(--font-sans)", fontSize: 20, fontWeight: 700, color: "#f0eef8" }}>
          {platform}
        </h1>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {subAccounts.map((sub) => (
          <SubAccountCard key={sub.id} sub={sub} accentColor={accentColor} onRefresh={onRefresh} />
        ))}
      </div>
    </div>
  );
}

const ConnectedAccounts = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<Account | null>(null);
  const [dialogOpen, setDialogOpen]             = useState(false);

  const isReady = useAuthStore((s) => s.isReady);
  const { data, isLoading, mutate } = useApiQuery<IntegrationsListResponse>(
    isReady ? "/integrations/list" : null
  );

  const accounts   = data ? mapIntegrationsToAccounts(data.integrations) : [];
  const handleBack = useCallback(() => setSelectedPlatform(null), []);
  const refresh    = useCallback(() => { void mutate(); }, [mutate]);

  if (selectedPlatform) {
    return (
      <PlatformDetailView
        account={selectedPlatform}
        onBack={handleBack}
        onRefresh={refresh}
      />
    );
  }

  return (
    <div className="p-5 lg:p-6 h-full overflow-y-auto" style={{ background: "#12121a" }}>
      <div className="flex items-center justify-end mb-5">
        <button
          onClick={() => setDialogOpen(true)}
          className="flex items-center gap-1 text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90"
          style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "linear-gradient(106.53deg, #7B2FFF 0%, #5B0FDF 100%)", borderRadius: 9, color: "#fff" }}
        >
          <Plus size={15} />
          Add Account
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-44 rounded-2xl animate-pulse" style={{ background: "#1c1c28" }} />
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
              onViewAll={setSelectedPlatform}
              onRefresh={refresh}
            />
          ))}
        </div>
      )}

      <AddAccountDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConnected={refresh}
      />
    </div>
  );
};

export default withPageTitle("Connected Accounts", ConnectedAccounts);
