"use client";

import { useState } from "react";
import { UserCheck, Lock, FileText, Users2 } from "lucide-react";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import AccountTab from "@/components/dashboard/settings/AccountTab";
import SecurityTab from "@/components/dashboard/settings/SecurityTab";
import BillingTab from "@/components/dashboard/settings/BillingTab";
import TeamsTab from "@/components/dashboard/settings/TeamsTab";

type Tab = "account" | "security" | "billing" | "teams";

const TABS: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: "account", label: "Account", icon: UserCheck },
  { key: "security", label: "Security", icon: Lock },
  { key: "billing", label: "Billing & Plans", icon: FileText },
  { key: "teams", label: "Teams", icon: Users2 },
];

const Settings = () => {
  const [tab, setTab] = useState<Tab>("account");

  return (
    <div
      className="p-5 lg:p-8 min-h-full"
      style={{ background: "var(--color-dark2)" }}
    >
      <div>
        <div className="flex items-center gap-1 mb-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="shrink-0 flex items-center gap-1.5 px-3 py-2 sm:px-5 sm:py-2.5 rounded-[9px] text-[12px] sm:text-[13px] font-semibold cursor-pointer transition-all whitespace-nowrap hover:text-[var(--color-off-white)]"
              style={{
                fontFamily: "var(--font-sans)",
                background:
                  tab === key
                    ? "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)"
                    : "transparent",
                color: tab === key ? "#ffffff" : "var(--color-muted3)",
                border:
                  tab === key
                    ? "1px solid var(--color-primary)"
                    : "1px solid var(--color-border2)",
              }}
              onMouseEnter={(e) => {
                if (tab !== key) {
                  e.currentTarget.style.background =
                    "color-mix(in srgb,var(--color-primary) 8%,transparent)";
                  e.currentTarget.style.borderColor =
                    "color-mix(in srgb,var(--color-primary) 35%,transparent)";
                }
              }}
              onMouseLeave={(e) => {
                if (tab !== key) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "var(--color-border2)";
                }
              }}
            >
              <Icon size={15} strokeWidth={tab === key ? 2.2 : 1.8} />
              {label}
            </button>
          ))}
        </div>

        {tab === "account" && <AccountTab />}
        {tab === "security" && <SecurityTab />}
        {tab === "billing" && <BillingTab />}
        {tab === "teams" && (
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
            <div
              className="flex items-center justify-center rounded-2xl mb-5"
              style={{
                width: 64,
                height: 64,
                background: "var(--color-empty-icon-bg)",
                border: "1px solid var(--color-empty-icon-border)",
              }}
            >
              <Users2 size={28} style={{ color: "var(--color-empty-icon)" }} />
            </div>

            <h2
              className="mb-2"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 28,
                fontWeight: 700,
                background:
                  "linear-gradient(99.02deg,#FF6B4A 0%,#FFB347 50%,#7B2FFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Coming Soon
            </h2>

            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                color: "var(--color-muted3)",
                maxWidth: 380,
                lineHeight: 1.7,
              }}
            >
              Team collaboration is on its way. Invite members, assign roles,
              and manage access — all in one place.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default withPageTitle(
  "Settings",
  Settings,
  "Manage your account preferences",
);
