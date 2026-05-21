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
    <div className="p-5 lg:p-8 min-h-full" style={{ background: "var(--color-dark2)" }}>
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
                    ? "linear-gradient(106.53deg, var(--color-purple) 0%, var(--color-purple-dark) 100%)"
                    : "transparent",
                color: tab === key ? "#ffffff" : "var(--color-muted3)",
                boxShadow:
                  tab === key ? "0 4px 18px color-mix(in srgb,var(--color-purple) 35%,transparent)" : "none",
              }}
              onMouseEnter={(e) => {
                if (tab !== key)
                  e.currentTarget.style.background = "color-mix(in srgb,var(--color-purple) 8%,transparent)";
              }}
              onMouseLeave={(e) => {
                if (tab !== key)
                  e.currentTarget.style.background = "transparent";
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
        {tab === "teams" && <TeamsTab />}
      </div>
    </div>
  );
};

export default withPageTitle(
  "Settings",
  Settings,
  "Manage your account preferences",
);
