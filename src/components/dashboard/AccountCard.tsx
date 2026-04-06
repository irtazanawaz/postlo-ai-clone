"use client";

import { useState } from "react";
import Image from "next/image";
import { apiRequest, ApiError } from "@/lib/api";
import { useSocialConnect } from "@/lib/hooks/useSocialConnect";
import toast from "react-hot-toast";

import { STATUS_CFG, deriveCardStatus, type Account, type AccountStatus, type SubAccount } from "./accountCards";

export type { Account, AccountStat, AccountStatus, SubAccount } from "./accountCards";

function AvatarStack({ accounts, onClick }: { accounts: SubAccount[]; onClick: () => void }) {
  const size = 30;
  const overlap = Math.round(size * 0.68);

  const showExtra = accounts.length > 3;
  const visible = showExtra ? accounts.slice(0, 2) : accounts.slice(0, 3);
  const extra = showExtra ? accounts.length - visible.length : 0;
  const extraAvatar = showExtra ? accounts[visible.length] : null;

  return (
    <div onClick={onClick} className="flex items-center justify-end cursor-pointer">
      {visible.map((a, i) => (
        <div
          key={a.id}
          className="relative shrink-0 rounded-full border-2 border-[#373745] overflow-hidden"
          style={{ width: size, height: size, marginLeft: i === 0 ? 0 : -overlap, zIndex: i + 1 }}
        >
          {a.avatarUrl ? (
            <Image src={a.avatarUrl} alt={a.name} fill sizes={`${size}px`} className="object-cover" />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center font-bold text-white"
              style={{ background: a.avatarBg, fontSize: Math.round(size * 0.38) }}
            >
              {a.handle.replace("@", "").charAt(0).toUpperCase()}
            </div>
          )}
        </div>
      ))}
      {extra > 0 && (
        <div
          className="relative shrink-0 rounded-full border-2 border-[#373745] overflow-hidden"
          style={{ width: size, height: size, marginLeft: -overlap, zIndex: visible.length + 1 }}
        >
          {extraAvatar?.avatarUrl ? (
            <Image src={extraAvatar.avatarUrl} alt={extraAvatar.name} fill sizes={`${size}px`} className="object-cover scale-105" style={{ filter: "saturate(0.95) contrast(1.05)" }} />
          ) : (
            <div className="absolute inset-0" style={{ background: "#252538B2" }} />
          )}
          <div className="absolute inset-0" style={{ background: "#252538B2" }} />
          <div className="relative w-full h-full flex items-center justify-center" style={{ color: "#FFFFFF", fontSize: 10, letterSpacing: -1 }}>
            + {extra}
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
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<AccountStatus>(() => deriveCardStatus(subAccounts));
  const activeCfg = STATUS_CFG[status];

  const { startConnect } = useSocialConnect(onRefresh);

  const handleDisconnect = async () => {
    setLoading(true);
    try {
      await apiRequest({
        url: "/integrations",
        method: "DELETE",
        data: { id: primary.id },
      });
      setStatus("disconnected");
      toast.success(`${platform} disconnected`);
      onRefresh?.();
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Failed to disconnect");
    } finally {
      setLoading(false);
    }
  };

  const handleReconnect = () => startConnect(primary.identifier);
  const handleConnect = () => startConnect(primary.identifier);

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
        <span
          className="px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide"
          style={{ background: activeCfg.bg, color: activeCfg.color, border: `1px solid ${activeCfg.border}`, fontFamily: "var(--font-sans)" }}
        >
          {activeCfg.label}
        </span>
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
              onClick={handleDisconnect}
              disabled={loading}
              className="flex-1 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: "var(--font-sans)", border: "1px solid #FF3C3C33", color: "#F87171", background: "#FF3C3C1A" }}
            >
              {loading ? "…" : "Disconnect"}
            </button>
          </div>
        )}
        {status === "reconnect" && (
          <button
            onClick={handleReconnect}
            className="w-full py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all border border-[#7B2FFF40] hover:opacity-85"
            style={{ fontFamily: "var(--font-sans)", background: "#7B2FFF33", color: "#fff" }}
          >
            Reconnect
          </button>
        )}
        {status === "disconnected" && (
          <button
            onClick={handleConnect}
            className="w-full py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-85"
            style={{ fontFamily: "var(--font-sans)", background: "#22D46B1F", border: "1px solid #22D46B33", color: "#22D46B" }}
          >
            + Connect {platform}
          </button>
        )}
      </div>
    </div>
  );
}
