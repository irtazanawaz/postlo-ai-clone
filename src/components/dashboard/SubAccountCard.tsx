"use client";

import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { STATUS_CFG, type AccountStatus, type SubAccount } from "./accountCards";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SubAccountCardProps {
  sub: SubAccount;
  accentColor: string;
}

// ─── Config ───────────────────────────────────────────────────────────────────

/** What status to transition to and what toast to show on button click */
const ACTION_CFG: Record<AccountStatus, { label: string; next: AccountStatus; className: string }> = {
  connected:    { label: "Disconnect", next: "disconnected", className: "border border-[#FF3C3C33] text-[#F87171]   bg-[#FF3C3C1A] hover:opacity-80"  },
  reconnect:    { label: "Reconnect",  next: "connected",    className: "border border-[#7B2FFF40] text-white       bg-[#7B2FFF33] hover:opacity-85"  },
  disconnected: { label: "Connect",    next: "connected",    className: "border border-[#22D46B33] text-[#22D46B]   bg-[#22D46B1F] hover:opacity-85"  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function Avatar({ sub }: { sub: SubAccount }) {
  const initial = sub.handle.replace("@", "").charAt(0).toUpperCase();
  const shared = "shrink-0 rounded-full ring-2 ring-[#1E1E2E] shadow-[0_10px_26px_rgba(0,0,0,0.45)]";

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

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SubAccountCard({ sub, accentColor }: SubAccountCardProps) {
  const [status, setStatus] = useState<AccountStatus>(sub.status);

  const statusCfg = STATUS_CFG[status];
  const actionCfg = ACTION_CFG[status];

  // TODO: replace with API call + optimistic update on integration
  const handleAction = () => {
    const { label, next } = actionCfg;
    setStatus(next);
    toast.success(`${sub.handle} ${label.toLowerCase()}ed`);
  };

  return (
    <div
      className="rounded-xl flex flex-col font-[var(--font-sans)]"
      style={{ background: "#1E1E2E", border: "1px solid #FFFFFF0F" }}
    >
      {/* Header: avatar + info + status + action */}
      <div className="flex items-center gap-3 px-5 py-4">
        <Avatar sub={sub} />

        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-bold text-[#F0EEF8] leading-[1.3]">{sub.name}</p>
          <div className="flex items-center gap-7">
            <p className="text-[11px] text-[#8A88A0]">{sub.handle}</p>
            <span
              className="shrink-0 px-2 py-0.5 -mt-3 rounded-full text-[10px] font-semibold tracking-wide"
              style={{ background: statusCfg.bg, color: statusCfg.color, border: `1px solid ${statusCfg.border}` }}
            >
              {statusCfg.label}
            </span>
          </div>
        </div>

        <button
          onClick={handleAction}
          className={`shrink-0 px-3.5 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer transition-all ${actionCfg.className}`}
        >
          {actionCfg.label}
        </button>
      </div>

      {/* Stats */}
      <div className="mx-5 mb-4 grid grid-cols-3 gap-2">
        {sub.stats.map((s, i) => (
          <div
            key={s.label}
            className="flex flex-col items-center justify-center py-2 rounded-xl"
            style={{ background: "#252538" }}
          >
            <span
              className="text-[17px] font-bold"
              style={{ color: i === 0 && s.value !== null ? accentColor : "#F0EEF8" }}
            >
              {s.value ?? "—"}
            </span>
            <span className="text-[9px] text-[#8A88A0] mt-0.5">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
