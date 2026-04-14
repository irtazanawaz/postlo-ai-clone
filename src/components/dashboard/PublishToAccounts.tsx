"use client";

import AccountDropdown from "@/components/ui/AccountDropdown";

export interface ConnectedAccount {
  id: string;
  username: string;
  avatarUrl?: string;
  board?: string;
}

export interface PlatformEntry {
  id: string;
  label: string;
  Icon: React.ElementType;
  accounts: ConnectedAccount[];
}

interface PublishToAccountsProps {
  platforms: PlatformEntry[];
  selectedAccounts: Record<string, Set<string>>;
  onToggleAccount: (platformId: string, accountId: string) => void;
}

export default function PublishToAccounts({
  platforms,
  selectedAccounts,
  onToggleAccount,
}: PublishToAccountsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-2 items-start">
      {platforms.map(({ id, Icon, accounts }) => {
        const selectedIds = selectedAccounts[id] ?? new Set<string>();
        const displayName =
          accounts.find((a) => selectedIds.has(a.id))?.username ??
          accounts[0]?.username ??
          "username";

        return (
          <AccountDropdown
            key={id}
            icon={Icon}
            displayName={displayName}
            isActive={selectedIds.size > 0}
            items={accounts}
            selectedIds={selectedIds}
            onToggleItem={(accountId) => onToggleAccount(id, accountId)}
          />
        );
      })}
    </div>
  );
}
