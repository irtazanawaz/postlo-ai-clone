"use client";

import { usePageTitle } from "@/hooks/usePageTitle";

export default function DashboardPage() {
  usePageTitle("Dashboard");

  return (
    <div className="p-6">
      <p className="text-slate-500 mt-1">Welcome back to Postlo AI.</p>
    </div>
  );
}
