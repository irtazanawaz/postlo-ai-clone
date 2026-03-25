"use client";

import { useState } from "react";
import { usePageTitle } from "@/hooks/usePageTitle";
import toast from "react-hot-toast";
import { FaInstagram, FaTiktok, FaLinkedin, FaYoutube, FaPinterest, FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

type AccountStatus = "connected" | "reconnect" | "disconnected";

interface Account {
  id: string;
  platform: string;
  handle: string;
  status: AccountStatus;
  stats: { value: string; label: string }[];
  Icon: React.ElementType;
  color: string;         // platform icon color
  accentColor: string;   // first stat value color
}

const ACCOUNTS: Account[] = [
  {
    id: "instagram", platform: "Instagram", handle: "@saramitchell", status: "connected",
    stats: [{ value: "180K", label: "Followers" }, { value: "6.4%", label: "Engage" }, { value: "48", label: "Posts/mo" }],
    Icon: FaInstagram, color: "#FF6B4A", accentColor: "#FF6B4A",
  },
  {
    id: "tiktok", platform: "TikTok", handle: "@saramitchell", status: "connected",
    stats: [{ value: "95K", label: "Followers" }, { value: "9.1%", label: "Engage" }, { value: "24", label: "Posts/mo" }],
    Icon: FaTiktok, color: "#FF4DAF", accentColor: "#FF4DAF",
  },
  {
    id: "twitter", platform: "Twitter / X", handle: "@saramitchell_", status: "reconnect",
    stats: [{ value: "44K", label: "Followers" }, { value: "3.3%", label: "Engage" }, { value: "—", label: "Posts/mo" }],
    Icon: FaXTwitter, color: "#F0EEF8", accentColor: "#F0EEF8",
  },
  {
    id: "linkedin", platform: "LinkedIn", handle: "Sara Mitchell", status: "connected",
    stats: [{ value: "12K", label: "Followers" }, { value: "4.8%", label: "Engage" }, { value: "13", label: "Posts/mo" }],
    Icon: FaLinkedin, color: "#3B8BFF", accentColor: "#3B8BFF",
  },
  {
    id: "youtube", platform: "YouTube", handle: "Sara Mitchell", status: "connected",
    stats: [{ value: "38K", label: "Subs" }, { value: "7.2%", label: "Engage" }, { value: "8", label: "Videos/mo" }],
    Icon: FaYoutube, color: "#FF0000", accentColor: "#FF0000",
  },
  {
    id: "facebook", platform: "Facebook", handle: "Sara Mitchell Page", status: "disconnected",
    stats: [{ value: "—", label: "Followers" }, { value: "—", label: "Engage" }, { value: "—", label: "Posts/mo" }],
    Icon: FaFacebook, color: "#1877F2", accentColor: "#60A5FA",
  },
  {
    id: "pinterest", platform: "Pinterest", handle: "@saramitchell", status: "connected",
    stats: [{ value: "8K", label: "Followers" }, { value: "5.1%", label: "Engage" }, { value: "16", label: "Pins/mo" }],
    Icon: FaPinterest, color: "#E60023", accentColor: "#E60023",
  },
];

const STATUS_CFG: Record<AccountStatus, { label: string; bg: string; color: string; border: string }> = {
  connected:    { label: "● Connected",   bg: "#22D46B1F",  color: "#22D46B", border: "#22D46B33"   },
  reconnect:    { label: "⚠ Reconnect",   bg: "#F5C5421A", color: "#F5C542", border: "#F5C54233" },
  disconnected: { label: "Not Connected", bg: "#252538", color: "#8A88A0", border: "#FFFFFF0F" },
};

function AccountCard({ account }: { account: Account }) {
  const [status, setStatus] = useState<AccountStatus>(account.status);
  const { Icon, platform, handle, stats, accentColor } = account;
  const cfg = STATUS_CFG[status];

  return (
    <div className="rounded-xl flex flex-col"
      style={{ background: "#1E1E2E", border: "1px solid #FFFFFF0F" }}>

      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div className="flex items-center gap-3">
            <Icon size={28} color={'#F0EEF8'} />
          <div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 700, color: "#F0EEF8", lineHeight: 1.3 }}>{platform}</p>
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
          <div key={i} className="flex flex-col items-center justify-center py-2 rounded-xl"
            style={{ background: "#252538" }}>
            <span style={{
              fontFamily: "var(--font-sans)", fontSize: 17, fontWeight: 700,
              color: i === 0 && s.value !== "—" ? accentColor : "#f0eef8",
            }}>
              {s.value}
            </span>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "#8A88A0", marginTop: 2 }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="px-5 pb-5">
        {status === "connected" && (
          <div className="flex gap-2">
            <button onClick={() => toast(`Opening ${platform} analytics…`)}
              className="flex-1 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:bg-white/5"
              style={{ fontFamily: "var(--font-sans)", border: "1px solid #FFFFFF1C", color: "#9A98AA" }}>
              View
            </button>
            <button onClick={() => { setStatus("disconnected"); toast.success(`${platform} disconnected`); }}
              className="flex-1 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80"
              style={{ fontFamily: "var(--font-sans)", border: "1px solid #FF3C3C33", color: "#F87171", background: "#FF3C3C1A" }}>
              Disconnect
            </button>
          </div>
        )}

        {status === "reconnect" && (
          <div className="flex gap-2">
            <button onClick={() => { setStatus("connected"); toast.success(`${platform} reconnected`); }}
              className="flex-1 py-2.5 rounded-lg border border-[#7B2FFF40] text-[13px] font-semibold cursor-pointer transition-all hover:opacity-85"
              style={{ fontFamily: "var(--font-sans)", background: "#7B2FFF33", color: "#fff" }}>
              Reconnect
            </button>
            <button onClick={() => toast(`${platform} removed`)}
              className="flex-1 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80"
              style={{ fontFamily: "var(--font-sans)", border: "1px solid #FF3C3C33", color: "#F87171", background: "#FF3C3C1A" }}>
              Remove
            </button>
          </div>
        )}

        {status === "disconnected" && (
          <button onClick={() => { setStatus("connected"); toast.success(`${platform} connected!`); }}
            className="w-full py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-85"
            style={{ fontFamily: "var(--font-sans)", background: "#22D46B1F", border: "1px solid #22D46B33", color: "#22D46B" }}>
            + Connect {platform}
          </button>
        )}
      </div>
    </div>
  );
}

export default function ConnectedAccountsPage() {
  usePageTitle("Connected Accounts");

  return (
    <div className="p-5 lg:p-6 h-full overflow-y-auto" style={{ background: "#12121a" }}>
      <div className="mb-6">
        <h1 style={{ fontFamily: "var(--font-sans)", fontSize: 22, fontWeight: 700, color: "#f0eef8" }}>
          Connected Accounts
        </h1>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#6B6880", marginTop: 3 }}>
          Manage platform connections
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {ACCOUNTS.map(account => <AccountCard key={account.id} account={account} />)}
      </div>
    </div>
  );
}
