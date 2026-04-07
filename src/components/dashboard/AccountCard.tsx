"use client";

import Image from "next/image";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";
import { useMutation } from "@/lib/api/useApi";
import { useSocialConnect } from "@/lib/hooks/useSocialConnect";
import DropdownMenu from "@/components/ui/DropdownMenu";
import RemoveAccountDialog from "@/components/dashboard/RemoveAccountDialog";
import useToggle from "@/lib/hooks/useToggle";
import { Loader } from "../ui";
import { STATUS_CFG, deriveCardStatus, type Account, type SubAccount } from "./accountCards";

export type { Account, AccountStat, AccountStatus, SubAccount } from "./accountCards";

function AvatarStack({ accounts, onClick }: { accounts: SubAccount[]; onClick: () => void }) {
  const SIZE = 30;
  const OVERLAP = Math.round(SIZE * 0.68);
  const MAX_AVATARS = 3;

  const visible = accounts.slice(0, accounts.length > MAX_AVATARS ? MAX_AVATARS - 1 : MAX_AVATARS);
  const overflowCount = accounts.length - visible.length;
  const extraAvatar = overflowCount > 0 ? accounts[visible.length] : null;

  return (
    <div onClick={onClick} className="flex items-center justify-end cursor-pointer">
      {visible.map((a, i) => (
        <div
          key={a.id}
          className="relative shrink-0 rounded-full border-2 border-[#373745] overflow-hidden"
          style={{ width: SIZE, height: SIZE, marginLeft: i === 0 ? 0 : -OVERLAP, zIndex: i + 1 }}
        >
          {a.avatarUrl ? (
            <Image src={a.avatarUrl} alt={a.name} fill sizes={`${SIZE}px`} className="object-cover" />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center font-bold text-white"
              style={{ background: a.avatarBg, fontSize: Math.round(SIZE * 0.38) }}
            >
              {a.handle.replace("@", "").charAt(0).toUpperCase()}
            </div>
          )}
        </div>
      ))}
      {overflowCount > 0 && (
        <div
          className="relative shrink-0 rounded-full border-2 border-[#373745] overflow-hidden"
          style={{ width: SIZE, height: SIZE, marginLeft: -OVERLAP, zIndex: visible.length + 1 }}
        >
          {extraAvatar?.avatarUrl ? (
            <Image src={extraAvatar.avatarUrl} alt={extraAvatar.name} fill sizes={`${SIZE}px`} className="object-cover scale-105" style={{ filter: "saturate(0.95) contrast(1.05)" }} />
          ) : (
            <div className="absolute inset-0" style={{ background: "#252538B2" }} />
          )}
          <div className="absolute inset-0" style={{ background: "#252538B2" }} />
          <div className="relative w-full h-full flex items-center justify-center" style={{ color: "#FFFFFF", fontSize: 10, letterSpacing: -1 }}>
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
}: {
  account: Account;
  onViewAll: (account: Account) => void;
  onRefresh?: () => void;
}) {
  const { Icon, platform, subAccounts, accentColor } = account;
  if (subAccounts.length === 0) return null;

  const primary = subAccounts[0];
  const status = deriveCardStatus(subAccounts);
  const activeCfg = STATUS_CFG[status];

  const removeDialog = useToggle(false);
  const { startConnect } = useSocialConnect(onRefresh);

  const { trigger: disable, isMutating: disabling } = useMutation("/integrations/disable", {
    onSuccess: () => { toast.success(`${platform} disconnected`); onRefresh?.(); },
    onError: (err) => toast.error(err.message ?? "Failed to disconnect"),
  });

  const { trigger: enable, isMutating: enabling } = useMutation("/integrations/enable", {
    onSuccess: () => { toast.success(`${platform} connected`); onRefresh?.(); },
    onError: (err) => toast.error(err.message ?? "Failed to connect"),
  });

  const { trigger: remove, isMutating: removing } = useMutation("/integrations", {
    onSuccess: () => { toast.success(`${platform} removed`); removeDialog.close(); onRefresh?.(); },
    onError: (err) => toast.error(err.message ?? "Failed to remove"),
  });

  const loading = disabling || enabling || removing;
  const payload = { data: { id: primary.id } };

  return (
    <div className="rounded-xl flex flex-col" style={{ background: "#1E1E2E", border: "1px solid #FFFFFF0F" }}>
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div className="flex items-center gap-3">
          <Icon size={28} color="#F0EEF8" />
          <div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 700, color: "#F0EEF8", lineHeight: 1.3 }}>
              {platform}
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>{primary.handle}</p>
          </div>
          {subAccounts.length > 1 && <AvatarStack accounts={subAccounts} onClick={() => onViewAll(account)} />}
        </div>

        <div className="flex items-center gap-2">
          <span
            className="px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide"
            style={{ background: activeCfg.bg, color: activeCfg.color, border: `1px solid ${activeCfg.border}`, fontFamily: "var(--font-sans)" }}
          >
            {activeCfg.label}
          </span>
          <DropdownMenu
            items={[{ label: "Remove", icon: <Trash2 size={16} />, onClick: removeDialog.open, variant: "danger" }]}
            menuWidth={110}
            menuHeight={56}
          />
        </div>
      </div>

      {primary.stats.length > 0 && (
        <div className="mx-5 mb-4 grid grid-cols-3 gap-2">
          {primary.stats.map((s, i) => (
            <div key={s.label} className="flex flex-col items-center justify-center py-2 rounded-xl" style={{ background: "#252538" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 17, fontWeight: 700, color: i === 0 && s.value !== null ? accentColor : "#F0EEF8" }}>
                {s.value ?? "—"}
              </span>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "#8A88A0", marginTop: 2 }}>{s.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="px-5 pb-5 flex flex-col gap-2">
        {status === "connected" && (
          <div className="flex gap-2">
            <button
              onClick={() => onViewAll(account)}
              className="flex-1 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:bg-white/5"
              style={{ fontFamily: "var(--font-sans)", border: "1px solid #FFFFFF1C", color: "#9A98AA" }}
            >
              View
            </button>
            <button
              onClick={() => disable(payload)}
              disabled={loading}
              className="flex-1 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: "var(--font-sans)", border: "1px solid #FF3C3C33", color: "#F87171", background: "#FF3C3C1A" }}
            >
              {disabling ?
                <span className="flex items-center justify-center gap-1">
                  <Loader />
                  Disconnecting...
                </span> : "Disconnect"}
            </button>
          </div>
        )}
        {status === "reconnect" && (
          <button
            onClick={() => startConnect(primary.identifier)}
            className="w-full py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all border border-[#7B2FFF40] hover:opacity-85"
            style={{ fontFamily: "var(--font-sans)", background: "#7B2FFF33", color: "#fff" }}
          >
            Reconnect
          </button>
        )}
        {status === "disconnected" && (
          <button
            onClick={() => enable(payload)}
            disabled={loading}
            className="w-full py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-85"
            style={{ fontFamily: "var(--font-sans)", background: "#22D46B1F", border: "1px solid #22D46B33", color: "#22D46B" }}
          >
            {enabling ? (
              <span className="flex items-center justify-center gap-1">
                <Loader />
                Connecting...
              </span>
            ) : (
              `+ Connect ${platform}`
            )}
          </button>
        )}
      </div>

      <RemoveAccountDialog
        open={removeDialog.isOpen}
        onClose={removeDialog.close}
        onConfirm={() => remove({ ...payload, method: "DELETE" })}
        loading={removing}
      />
    </div>
  );
}
