"use client";

import Image from "next/image";
import toast from "react-hot-toast";
import { UserCircle2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@/lib/api/useApi";
import { useSocialConnect } from "@/lib/hooks/useSocialConnect";
import { useAccountAnalytics } from "@/lib/hooks/useAccountAnalytics";
import {
  STATUS_CFG,
  type AccountStatus,
  type SubAccount,
} from "./accountCards";
import { Loader } from "../ui";
import DropdownMenu from "@/components/ui/DropdownMenu";
import RemoveAccountDialog from "@/components/dashboard/RemoveAccountDialog";
import useToggle from "@/lib/hooks/useToggle";

export interface SubAccountCardProps {
  sub: SubAccount;
  accentColor: string;
  onRefresh?: () => void;
}

function Avatar({ sub }: { sub: SubAccount }) {
  const initial = sub.handle.replace("@", "").charAt(0).toUpperCase();
  const shared =
    "shrink-0 rounded-full ring-2 ring-[var(--color-surface-800)] shadow-[0_10px_26px_rgba(0,0,0,0.45)]";

  if (sub.avatarUrl === "/no-picture.jpg") {
    return (
      <div
        className={`${shared} flex items-center justify-center bg-[var(--color-dark4)] text-[var(--color-muted3)]`}
        style={{ width: 42, height: 42 }}
      >
        <UserCircle2 size={28} />
      </div>
    );
  }

  if (sub.avatarUrl) {
    return (
      <Image
        src={sub.avatarUrl}
        alt={sub.name}
        width={42}
        height={42}
        className={`${shared} object-cover`}
      />
    );
  }

  return (
    <div
      className={`${shared} flex items-center justify-center text-white font-bold`}
      style={{ width: 42, height: 42, background: sub.avatarBg, fontSize: 16 }}
    >
      {initial}
    </div>
  );
}

export default function SubAccountCard({
  sub,
  accentColor,
  onRefresh,
}: SubAccountCardProps) {
  const [status, setStatus] = useState<AccountStatus>(sub.status);
  const { startConnect } = useSocialConnect(onRefresh);
  const { stats, isLoading: statsLoading } = useAccountAnalytics(
    sub.id,
    sub.identifier,
  );
  const displayStats = sub.stats.length > 0 ? sub.stats : stats;
  const removeDialog = useToggle(false);

  const { trigger: disable, isMutating: disabling } = useMutation(
    "/integrations/disable",
    {
      onSuccess: () => {
        toast.success(`${sub.name} disconnected`);
        setStatus("disconnected");
        onRefresh?.();
      },
      onError: (err) => toast.error(err.message ?? "Failed to disconnect"),
    },
  );

  const { trigger: enable, isMutating: enabling } = useMutation(
    "/integrations/enable",
    {
      onSuccess: () => {
        toast.success(`${sub.name} connected`);
        setStatus("connected");
        onRefresh?.();
      },
      onError: (err) => toast.error(err.message ?? "Failed to connect"),
    },
  );

  const { trigger: remove, isMutating: removing } = useMutation(
    "/integrations",
    {
      onSuccess: () => {
        toast.success(`${sub.name} removed`);
        removeDialog.close();
        onRefresh?.();
      },
      onError: (err) => toast.error(err.message ?? "Failed to remove"),
    },
  );

  const loading = disabling || enabling || removing;
  const statusCfg = STATUS_CFG[status];
  const payload = { data: { id: sub.id } };

  return (
    <div
      className="rounded-xl flex flex-col font-(--font-sans)"
      style={{ background: "var(--color-surface-800)", border: "1px solid var(--color-border)" }}
    >
      <div className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center">
        {/* Row 1: avatar + name/handle + status badge */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <Avatar sub={sub} />
          <div className="min-w-0">
            <p className="text-[14px] font-bold text-[var(--color-off-white)] leading-[1.3]">
              {sub.name}
            </p>
            <p className="text-[11px] text-[var(--color-muted3)] truncate">
              {sub.handle}
            </p>
          </div>
          <span
            className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ml-auto sm:ml-0"
            style={{
              background: statusCfg.bg,
              color: statusCfg.color,
              border: `1px solid ${statusCfg.border}`,
            }}
          >
            {statusCfg.label}
          </span>
        </div>

        {/* Row 2 on mobile / inline on desktop: action button + dropdown */}
        <div className="flex items-center justify-between sm:justify-start sm:gap-2 shrink-0">
          <div>
            {status === "connected" && (
              <button
                onClick={() => disable(payload)}
                disabled={loading}
                className="px-3.5 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "var(--font-sans)",
                  border: "1px solid #FF3C3C33",
                  color: "#F87171",
                  background: "#FF3C3C1A",
                }}
              >
                {disabling ? (
                  <span className="flex items-center gap-1">
                    <Loader />
                    Disconnecting…
                  </span>
                ) : (
                  "Disconnect"
                )}
              </button>
            )}

            {status === "reconnect" && (
              <button
                onClick={() => startConnect(sub.identifier)}
                disabled={loading}
                className="px-3.5 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer transition-all hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "var(--font-sans)",
                  border: "1px solid color-mix(in srgb,var(--color-primary) 25%,transparent)",
                  color: "var(--color-off-white)",
                  background: "color-mix(in srgb,var(--color-primary) 20%,transparent)",
                }}
              >
                Reconnect
              </button>
            )}

            {status === "disconnected" && (
              <button
                onClick={() => enable(payload)}
                disabled={loading}
                className="px-3.5 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer transition-all hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "var(--font-sans)",
                  border: "1px solid #22D46B33",
                  color: "#22D46B",
                  background: "#22D46B1F",
                }}
              >
                {enabling ? (
                  <span className="flex items-center gap-1">
                    <Loader />
                    Connecting…
                  </span>
                ) : (
                  "+ Connect"
                )}
              </button>
            )}
          </div>

          <DropdownMenu
            items={[
              {
                label: "Remove",
                icon: <Trash2 size={16} />,
                onClick: removeDialog.open,
                variant: "danger",
              },
            ]}
            menuWidth={110}
            menuHeight={56}
          />
        </div>
      </div>

      {statsLoading && (
        <div className="mx-5 mb-5 grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-12 rounded-xl animate-pulse"
              style={{ background: "var(--color-dark4)" }}
            />
          ))}
        </div>
      )}
      {!statsLoading && displayStats.length > 0 && (
        <>
          <div className="mx-5 mb-3 grid grid-cols-3 gap-2">
            {displayStats.map((s, i) => (
              <div
                key={s.label}
                className="flex flex-col items-center justify-center py-2 rounded-xl"
                style={{ background: "var(--color-dark4)" }}
              >
                <span
                  className="text-[17px] font-bold"
                  style={{
                    color:
                      i === 0 && s.value !== null ? accentColor : "var(--color-off-white)",
                  }}
                >
                  {s.value ?? "—"}
                </span>
                <span className="text-[9px] text-[var(--color-muted3)] mt-0.5">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      <RemoveAccountDialog
        open={removeDialog.isOpen}
        onClose={removeDialog.close}
        onConfirm={() => remove({ ...payload, method: "DELETE" })}
        loading={removing}
      />
    </div>
  );
}
