"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export type AccountStatus = "connected" | "reconnect" | "disconnected";

export interface AccountStat {
  value: string;
  label: string;
}

export interface Account {
  id: string;
  platform: string;
  handle: string;
  status: AccountStatus;
  stats: AccountStat[];
  Icon: React.ElementType;
  accentColor: string;
}

const STATUS_CFG: Record<AccountStatus, { label: string; bg: string; color: string; border: string }> = {
  connected:    { label: "● Connected",   bg: "#22D46B1F", color: "#22D46B", border: "#22D46B33"  },
  reconnect:    { label: "⚠ Reconnect",   bg: "#F5C5421A", color: "#F5C542", border: "#F5C54233" },
  disconnected: { label: "Not Connected", bg: "#252538",   color: "#8A88A0", border: "#FFFFFF0F"  },
};

const btn = "flex-1 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all";

export default function AccountCard({ account }: { account: Account }) {
  const [status, setStatus] = useState<AccountStatus>(account.status);
  const { Icon, platform, handle, stats, accentColor } = account;
  const cfg = STATUS_CFG[status];

  const handleConnect    = () => { setStatus("connected");    toast.success(`${platform} connected`);    };
  const handleDisconnect = () => { setStatus("disconnected"); toast.success(`${platform} disconnected`); };
  const handleReconnect  = () => { setStatus("connected");    toast.success(`${platform} reconnected`);  };
  const handleRemove     = () => {                            toast(`${platform} removed`);               };
  const handleView       = () => {                            toast(`Opening ${platform} analytics…`);   };

  return (
    <div className="rounded-xl flex flex-col" style={{ background: "#1E1E2E", border: "1px solid #FFFFFF0F" }}>

      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div className="flex items-center gap-3">
          <Icon size={28} color="#F0EEF8" />
          <div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 700, color: "#F0EEF8", lineHeight: 1.3 }}>
              {platform}
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>{handle}</p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide"
          style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, fontFamily: "var(--font-sans)" }}>
          {cfg.label}
        </span>
      </div>

      <div className="mx-5 mb-4 grid grid-cols-3 gap-2">
        {stats.map((s, i) => (
          <div key={s.label} className="flex flex-col items-center justify-center py-2 rounded-xl" style={{ background: "#252538" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 17, fontWeight: 700, color: i === 0 && s.value !== "—" ? accentColor : "#F0EEF8" }}>
              {s.value}
            </span>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "#8A88A0", marginTop: 2 }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      <div className="px-5 pb-5">
        {status === "connected" && (
          <div className="flex gap-2">
            <button onClick={handleView}
              className={`${btn} hover:bg-white/5`}
              style={{ fontFamily: "var(--font-sans)", border: "1px solid #FFFFFF1C", color: "#9A98AA" }}>
              View
            </button>
            <button onClick={handleDisconnect}
              className={`${btn} hover:opacity-80`}
              style={{ fontFamily: "var(--font-sans)", border: "1px solid #FF3C3C33", color: "#F87171", background: "#FF3C3C1A" }}>
              Disconnect
            </button>
          </div>
        )}

        {status === "reconnect" && (
          <div className="flex gap-2">
            <button onClick={handleReconnect}
              className={`${btn} border border-[#7B2FFF40] hover:opacity-85`}
              style={{ fontFamily: "var(--font-sans)", background: "#7B2FFF33", color: "#fff" }}>
              Reconnect
            </button>
            <button onClick={handleRemove}
              className={`${btn} hover:opacity-80`}
              style={{ fontFamily: "var(--font-sans)", border: "1px solid #FF3C3C33", color: "#F87171", background: "#FF3C3C1A" }}>
              Remove
            </button>
          </div>
        )}

        {status === "disconnected" && (
          <button onClick={handleConnect}
            className="w-full py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-85"
            style={{ fontFamily: "var(--font-sans)", background: "#22D46B1F", border: "1px solid #22D46B33", color: "#22D46B" }}>
            + Connect {platform}
          </button>
        )}
      </div>

    </div>
  );
}
