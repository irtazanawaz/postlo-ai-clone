"use client";

import { useState, useCallback } from "react";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { useBackButton } from "@/lib/hooks/useBackButton";
import AccountCard from "@/components/dashboard/AccountCard";
import SubAccountCard from "@/components/dashboard/SubAccountCard";
import { MOCK_ACCOUNTS, type Account } from "@/components/dashboard/accountCards";

function PlatformDetailView({ account, onBack }: { account: Account; onBack: () => void }) {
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
        {subAccounts.map(sub => (
          <SubAccountCard key={sub.id} sub={sub} accentColor={accentColor} />
        ))}
      </div>
    </div>
  );
}

const ConnectedAccounts = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<Account | null>(null);

  const accounts = MOCK_ACCOUNTS;
  const handleBack = useCallback(() => setSelectedPlatform(null), []);

  if (selectedPlatform) {
    return (
      <PlatformDetailView
        account={selectedPlatform}
        onBack={handleBack}
      />
    );
  }

  return (
    <div className="p-5 lg:p-6 h-full overflow-y-auto" style={{ background: "#12121a" }}>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {accounts.map(account => (
          <AccountCard key={account.id} account={account} onViewAll={setSelectedPlatform} />
        ))}
      </div>
    </div>
  );
};

export default withPageTitle("Connected Accounts", ConnectedAccounts);
