"use client";

import Image from "next/image";
import toast from "react-hot-toast";
import { useMutation } from "@/lib/api/useApi";
import RemoveAccountDialog from "@/components/dashboard/RemoveAccountDialog";
import useToggle from "@/lib/hooks/useToggle";
import { Loader } from "../ui";
import {
  STATUS_CFG,
  deriveCardStatus,
  type Account,
  type AccountStat,
  type SubAccount,
} from "./accountCards";

export type {
  Account,
  AccountStat,
  AccountStatus,
  SubAccount,
} from "./accountCards";

function AvatarStack({
  accounts,
  onClick,
}: {
  accounts: SubAccount[];
  onClick: () => void;
}) {
  const SIZE = 30;
  const OVERLAP = Math.round(SIZE * 0.68);
  const MAX_AVATARS = 3;

  const visible = accounts.slice(
    0,
    accounts.length > MAX_AVATARS ? MAX_AVATARS - 1 : MAX_AVATARS,
  );
  const overflowCount = accounts.length - visible.length;
  const extraAvatar = overflowCount > 0 ? accounts[visible.length] : null;

  return (
    <div
      onClick={onClick}
      className="flex items-center justify-end cursor-pointer"
    >
      {visible.map((a, i) => (
        <div
          key={a.id}
          className="relative shrink-0 rounded-full border-2 border-surface-800 overflow-hidden"
          style={{
            width: SIZE,
            height: SIZE,
            marginLeft: i === 0 ? 0 : -OVERLAP,
            zIndex: i + 1,
          }}
        >
          {a.avatarUrl && !a.avatarUrl.includes("no-picture") ? (
            <Image
              src={a.avatarUrl}
              alt={a.name}
              fill
              sizes={`${SIZE}px`}
              className="object-cover"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center font-bold text-white"
              style={{
                background: a.avatarBg,
                fontSize: Math.round(SIZE * 0.38),
              }}
            >
              {a.handle.replace("@", "").charAt(0).toUpperCase()}
            </div>
          )}
        </div>
      ))}
      {overflowCount > 0 && (
        <div
          className="relative shrink-0 rounded-full border-2 border-surface-800 overflow-hidden"
          style={{
            width: SIZE,
            height: SIZE,
            marginLeft: -OVERLAP,
            zIndex: visible.length + 1,
          }}
        >
          {extraAvatar?.avatarUrl &&
          !extraAvatar.avatarUrl.includes("no-picture") ? (
            <Image
              src={extraAvatar.avatarUrl}
              alt={extraAvatar.name}
              fill
              sizes={`${SIZE}px`}
              className="object-cover scale-105"
              style={{ filter: "saturate(0.95) contrast(1.05)" }}
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{ background: "var(--color-dark4)B2" }}
            />
          )}
          <div
            className="absolute inset-0"
            style={{ background: "var(--color-dark4)B2" }}
          />
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{ color: "#FFFFFF", fontSize: 10, letterSpacing: -1 }}
          >
            + {overflowCount}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AccountCard({
  account,
  onViewAll,
  onRefresh,
  platformStats,
  statsLoading,
}: {
  account: Account;
  onViewAll: (account: Account) => void;
  onRefresh?: () => void;
  platformStats?: AccountStat[];
  statsLoading?: boolean;
}) {
  const { Icon, platform, subAccounts, accentColor, id } = account;
  if (subAccounts.length === 0) return null;

  const primary = subAccounts[0];
  const displayStats = platformStats ?? primary.stats;
  const status = deriveCardStatus(subAccounts);
  const activeCfg = STATUS_CFG[status];
  const removeEntity =
    id === "facebook" ? "pages" : id === "youtube" ? "channels" : "accounts";
  const removeDescription = `This will remove all ${removeEntity} from Postlo. You can reconnect anytime.`;

  const removeDialog = useToggle(false);

  const { trigger: remove, isMutating: removing } = useMutation(
    "/integrations",
    {
      onSuccess: () => {
        toast.success(`${platform} removed`);
        removeDialog.close();
        onRefresh?.();
      },
      onError: (err) => toast.error(err.message ?? "Failed to remove"),
    },
  );

  const allIds = subAccounts.map((s) => s.id);
  const removePayload = { data: { ids: allIds }, method: "DELETE" as const };

  return (
    <div
      className="rounded-xl flex flex-col"
      style={{ background: "var(--color-surface-800)", border: "1px solid var(--color-border)" }}
    >
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div className="flex items-center gap-3">
          <Icon size={28} color="var(--color-off-white)" />
          <div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 15,
                fontWeight: 700,
                color: "var(--color-off-white)",
                lineHeight: 1.3,
              }}
            >
              {platform}
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                color: "var(--color-muted3)",
              }}
            >
              {primary.handle}
            </p>
          </div>
          {subAccounts.length > 1 && (
            <AvatarStack
              accounts={subAccounts}
              onClick={() => onViewAll(account)}
            />
          )}
        </div>

        <div className="flex items-center gap-2">
          <span
            className="px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide"
            style={{
              background: activeCfg.bg,
              color: activeCfg.color,
              border: `1px solid ${activeCfg.border}`,
              fontFamily: "var(--font-sans)",
            }}
          >
            {activeCfg.label}
          </span>
        </div>
      </div>

      {statsLoading ? (
        <div className="mx-5 mb-4 grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-14 rounded-xl animate-pulse"
              style={{ background: "var(--color-dark4)" }}
            />
          ))}
        </div>
      ) : (
        <div className="mx-5 mb-4 grid grid-cols-3 gap-2">
          {(displayStats.length > 0
            ? displayStats
            : [
                { label: "Followers", value: null },
                { label: "Posts/Month", value: null },
                { label: "Engagement", value: null },
              ]
          ).map((s, i) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-center py-2 rounded-xl"
              style={{ background: "var(--color-dark4)" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 17,
                  fontWeight: 700,
                  color: i === 0 && s.value !== null ? accentColor : "var(--color-off-white)",
                }}
              >
                {s.value ?? "—"}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 10,
                  color: "var(--color-muted3)",
                  marginTop: 2,
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="px-5 pb-5 flex flex-col gap-2">
        <div className="flex gap-2">
          <button
            onClick={() => onViewAll(account)}
            className="new-post-btn flex-1 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:bg-(--hover-subtle)"
            style={{
              fontFamily: "var(--font-sans)",
              border: "1px solid var(--color-border2)",
              color: "var(--color-muted2)",
            }}
          >
            View
          </button>
          <button
            onClick={removeDialog.open}
            disabled={removing}
            className="flex-1 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              fontFamily: "var(--font-sans)",
              border: "1px solid #FF3C3C33",
              color: "#F87171",
              background: "#FF3C3C1A",
            }}
          >
            {removing ? (
              <span className="flex items-center justify-center gap-1">
                <Loader />
                Removing...
              </span>
            ) : (
              "Remove"
            )}
          </button>
        </div>
      </div>

      <RemoveAccountDialog
        open={removeDialog.isOpen}
        onClose={removeDialog.close}
        onConfirm={() => remove(removePayload)}
        loading={removing}
        description={removeDescription}
      />
    </div>
  );
}
