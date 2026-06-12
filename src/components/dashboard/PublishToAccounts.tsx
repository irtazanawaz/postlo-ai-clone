"use client";

import { useMemo } from "react";
import AccountDropdown from "@/components/ui/AccountDropdown";
import {
  toAccountScheduleDraft,
  toScheduledAtIso,
  type AccountScheduleDraft,
  type AccountScheduleSettings,
  type ScheduleMode,
} from "@/types/publish";
import type { MediaItem } from "@/types/media";
import { getPlatformMediaRestriction } from "@/lib/platformMediaSupport";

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
  accountScheduleSettings: AccountScheduleSettings;
  onToggleAccount: (platformId: string, accountId: string) => void;
  onScheduleModeChange: (
    platformId: string,
    accountId: string,
    mode: ScheduleMode,
  ) => void;
  onScheduledAtChange: (
    platformId: string,
    accountId: string,
    value: string,
  ) => void;
  lockedAccountIds?: Set<string>;
  uploadedMedia?: MediaItem[];
}

const EMPTY_DRAFT_SCHEDULE: AccountScheduleDraft = {
  mode: "now",
  date: "",
  time: "",
};

export default function PublishToAccounts({
  platforms,
  selectedAccounts,
  accountScheduleSettings,
  onToggleAccount,
  onScheduleModeChange,
  onScheduledAtChange,
  lockedAccountIds,
  uploadedMedia = [],
}: PublishToAccountsProps) {
  const selectedAccountIds = useMemo(
    () =>
      Object.values(selectedAccounts).flatMap((accountIds) => [...accountIds]),
    [selectedAccounts],
  );

  const scheduledCount = selectedAccountIds.filter(
    (accountId) => accountScheduleSettings[accountId]?.mode === "schedule",
  ).length;
  const draftCount = selectedAccountIds.filter(
    (accountId) => accountScheduleSettings[accountId]?.mode === "draft",
  ).length;
  const immediateCount = selectedAccountIds.length - scheduledCount - draftCount;

  const schedules = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(accountScheduleSettings).map(([accountId, setting]) => [
          accountId,
          toAccountScheduleDraft(setting),
        ]),
      ),
    [accountScheduleSettings],
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 2xl:grid-cols-2 gap-2">
        {platforms.map(({ id, Icon, accounts }) => {
          const selectedIds = selectedAccounts[id] ?? new Set<string>();
          const displayName =
            accounts.find((account) => selectedIds.has(account.id))?.username ??
            accounts[0]?.username ??
            "username";
          const disabledReason =
            getPlatformMediaRestriction(id, uploadedMedia) ?? undefined;

          return (
            <AccountDropdown
              key={id}
              icon={Icon}
              displayName={displayName}
              isActive={selectedIds.size > 0}
              items={accounts}
              selectedIds={selectedIds}
              schedules={schedules}
              lockedIds={lockedAccountIds}
              disabledReason={disabledReason}
              onToggleItem={(accountId) => onToggleAccount(id, accountId)}
              onScheduleChange={(accountId, patch) => {
                if (patch.mode) {
                  onScheduleModeChange(id, accountId, patch.mode);
                }

                const next = {
                  ...(schedules[accountId] ?? EMPTY_DRAFT_SCHEDULE),
                  ...patch,
                };

                if ((patch.date || patch.time) && next.date && next.time) {
                  onScheduledAtChange(
                    id,
                    accountId,
                    toScheduledAtIso(next.date, next.time),
                  );
                }
              }}
            />
          );
        })}
      </div>

      {selectedAccountIds.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {immediateCount > 0 && (
            <div
              className="rounded-[12px] px-4 py-3"
              style={{
                background: "var(--color-dark4)",
                border: "1px solid var(--color-border)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 12,
                  color: "var(--color-text-soft)",
                }}
              >
                {immediateCount} account{immediateCount !== 1 ? "s" : ""} will
                post immediately
              </p>
            </div>
          )}

          {draftCount > 0 && (
            <div
              className="rounded-[12px] px-4 py-3"
              style={{
                background: "var(--color-dark4)",
                border: "1px solid var(--color-border)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 12,
                  color: "var(--color-text-soft)",
                }}
              >
                {draftCount} account{draftCount !== 1 ? "s" : ""} saved as
                draft
              </p>
            </div>
          )}

          {scheduledCount > 0 && (
            <div
              className="rounded-[12px] px-4 py-3"
              style={{
                background: "var(--color-dark4)",
                border: "1px solid var(--color-border)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 12,
                  color: "var(--color-text-soft)",
                }}
              >
                {scheduledCount} account{scheduledCount !== 1 ? "s" : ""}{" "}
                scheduled
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
