"use client";

import { Bell, Menu } from "lucide-react";
import { useSidebarStore } from "@/store/sidebarStore";

export default function Header() {
  const toggle = useSidebarStore((s) => s.toggle);

  return (
    <header className="h-16 flex items-center justify-between px-4 lg:px-6 bg-white border-b border-slate-200 shrink-0">
      <button
        onClick={toggle}
        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer lg:hidden"
        aria-label="Toggle sidebar"
      >
        <Menu className="size-5" />
      </button>

      <div className="hidden lg:block" />

      <div className="flex items-center gap-2">
        <button className="relative p-2 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer">
          <Bell className="size-5" />
        </button>

        <div className="size-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-semibold cursor-pointer">
          U
        </div>
      </div>
    </header>
  );
}
