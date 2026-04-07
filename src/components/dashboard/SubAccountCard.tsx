"use client";

import Image from "next/image";
import toast from "react-hot-toast";
import { useMutation } from "@/lib/api/useApi";
import { useSocialConnect } from "@/lib/hooks/useSocialConnect";
import { STATUS_CFG, type AccountStatus, type SubAccount } from "./accountCards";

export interface SubAccountCardProps {
  sub: SubAccount;
  accentColor: string;
  onRefresh?: () => void;
}

const ACTION_CFG: Record<AccountStatus, { label: string; className: string }> = {
  connected:    { label: "Disconnect", className: "border border-[#FF3C3C33] text-[#F87171] bg-[#FF3C3C1A] hover:opacity-80" },
  reconnect:    { label: "Reconnect",  className: "border border-[#7B2FFF40] text-white     bg-[#7B2FFF33] hover:opacity-85" },
  disconnected: { label: "Connect",    className: "border border-[#22D46B33] text-[#22D46B] bg-[#22D46B1F] hover:opacity-85" },
};

function Avatar({ sub }: { sub: SubAccount }) {
  const initial = sub.handle.replace("@", "").charAt(0).toUpperCase();
  const shared  = "shrink-0 rounded-full ring-2 ring-[#1E1E2E] shadow-[0_10px_26px_rgba(0,0,0,0.45)]";

  if (sub.avatarUrl) {
    return <Image src={sub.avatarUrl} alt={sub.name} width={42} height={42} className={`${shared} object-cover`} />;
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

export default function SubAccountCard({ sub, accentColor, onRefresh }: SubAccountCardProps) {
  const { startConnect } = useSocialConnect(onRefresh);

  const { trigger: disable, isMutating: disabling } = useMutation("/integrations/disable", {
    onSuccess: () => { toast.success(`${sub.name} disconnected`); onRefresh?.(); },
    onError:   (err) => toast.error(err.message ?? "Failed to disconnect"),
  });

  const { trigger: enable, isMutating: enabling } = useMutation("/integrations/enable", {
    onSuccess: () => { toast.success(`${sub.name} connected`); onRefresh?.(); },
    onError:   (err) => toast.error(err.message ?? "Failed to connect"),
  });

  const loading    = disabling || enabling;
  const statusCfg  = STATUS_CFG[sub.status];
  const actionCfg  = ACTION_CFG[sub.status];
  const payload    = { data: { id: sub.id } };

  const handleAction = () => {
    if (sub.status === "connected")    disable(payload);
    else if (sub.status === "reconnect") startConnect(sub.identifier);
    else                               enable(payload);
  };

  return (
    <div className="rounded-xl flex flex-col font-[--font-sans]" style={{ background: "#1E1E2E", border: "1px solid #FFFFFF0F" }}>
      <div className="flex items-center gap-3 px-5 py-5">
        <Avatar sub={sub} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-5">
            <div>
              <p className="text-[14px] font-bold text-[#F0EEF8] leading-[1.3]">{sub.name}</p>
              <p className="text-[11px] text-[#8A88A0] shrink truncate">{sub.handle}</p>
            </div>
            <span
              className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide"
              style={{ background: statusCfg.bg, color: statusCfg.color, border: `1px solid ${statusCfg.border}` }}
            >
              {statusCfg.label}
            </span>
          </div>
        </div>

        <button
          onClick={handleAction}
          disabled={loading}
          className={`shrink-0 px-3.5 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed ${actionCfg.className}`}
        >
          {loading ? "…" : actionCfg.label}
        </button>
      </div>

      {sub.stats.length > 0 && (
        <div className="mx-5 grid grid-cols-3 gap-2">
          {sub.stats.map((s, i) => (
            <div key={s.label} className="flex flex-col items-center justify-center py-2 rounded-xl" style={{ background: "#252538" }}>
              <span className="text-[17px] font-bold" style={{ color: i === 0 && s.value !== null ? accentColor : "#F0EEF8" }}>
                {s.value ?? "—"}
              </span>
              <span className="text-[9px] text-[#8A88A0] mt-0.5">{s.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
