"use client";

import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { FaInstagram, FaTiktok, FaLinkedin, FaYoutube, FaPinterest, FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import AccountCard, { type Account } from "@/components/dashboard/AccountCard";

const ACCOUNTS: Account[] = [
  {
    id: "instagram", platform: "Instagram", handle: "@saramitchell", status: "connected",
    stats: [{ value: "180K", label: "Followers" }, { value: "6.4%", label: "Engage" }, { value: "48", label: "Posts/mo" }],
    Icon: FaInstagram, accentColor: "#FF6B4A",
  },
  {
    id: "tiktok", platform: "TikTok", handle: "@saramitchell", status: "connected",
    stats: [{ value: "95K", label: "Followers" }, { value: "9.1%", label: "Engage" }, { value: "24", label: "Posts/mo" }],
    Icon: FaTiktok, accentColor: "#FF4DAF",
  },
  {
    id: "twitter", platform: "Twitter / X", handle: "@saramitchell_", status: "reconnect",
    stats: [{ value: "44K", label: "Followers" }, { value: "3.3%", label: "Engage" }, { value: "—", label: "Posts/mo" }],
    Icon: FaXTwitter, accentColor: "#F0EEF8",
  },
  {
    id: "linkedin", platform: "LinkedIn", handle: "Sara Mitchell", status: "connected",
    stats: [{ value: "12K", label: "Followers" }, { value: "4.8%", label: "Engage" }, { value: "13", label: "Posts/mo" }],
    Icon: FaLinkedin, accentColor: "#3B8BFF",
  },
  {
    id: "youtube", platform: "YouTube", handle: "Sara Mitchell", status: "connected",
    stats: [{ value: "38K", label: "Subs" }, { value: "7.2%", label: "Engage" }, { value: "8", label: "Videos/mo" }],
    Icon: FaYoutube, accentColor: "#FF0000",
  },
  {
    id: "facebook", platform: "Facebook", handle: "Sara Mitchell Page", status: "disconnected",
    stats: [{ value: "—", label: "Followers" }, { value: "—", label: "Engage" }, { value: "—", label: "Posts/mo" }],
    Icon: FaFacebook, accentColor: "#60A5FA",
  },
  {
    id: "pinterest", platform: "Pinterest", handle: "@saramitchell", status: "connected",
    stats: [{ value: "8K", label: "Followers" }, { value: "5.1%", label: "Engage" }, { value: "16", label: "Pins/mo" }],
    Icon: FaPinterest, accentColor: "#E60023",
  },
];

function ConnectedAccountsPage() {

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

export default withPageTitle("Connected Accounts", ConnectedAccountsPage);
