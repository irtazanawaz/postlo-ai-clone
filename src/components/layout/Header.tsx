"use client";

import { Bell, Menu, Plus, Sparkles } from "lucide-react";
import { useSidebarStore } from "@/store/sidebarStore";
import { useHeaderStore } from "@/store/headerStore";

function getFormattedDate() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
}

export default function Header() {
  const toggle   = useSidebarStore((s) => s.toggle);
  const pageName = useHeaderStore((s) => s.title);

  return (
    <header className="h-16 flex items-center justify-between px-4 lg:px-6 bg-surface-900 border-b border-white/5 shrink-0">
      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          className="p-2 rounded-lg text-slate-400 hover:bg-white/5 transition-colors cursor-pointer lg:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu className="size-5" />
        </button>
        <div>
          <h1 style={{ fontFamily: "var(--font-hero)", fontWeight: 700, fontSize: 20, color: "#f0eef8", lineHeight: 1.2 }}>
            {pageName}
          </h1>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#6b6880", lineHeight: 1.3 }}>
            {getFormattedDate()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="flex items-center gap-1.5 px-4 py-2 text-slate-300 cursor-pointer transition-colors hover:bg-white/5"
          style={{ border: "1px solid rgba(255,255,255,0.1)", fontSize: 13, fontFamily: "var(--font-sans)", fontWeight: 500, borderRadius: 10 }}
        >
          <Plus className="size-4" />
          New Post
        </button>

        <button
          className="flex items-center gap-1.5 px-4 py-2 text-white cursor-pointer transition-opacity hover:opacity-90"
          style={{ background: "#7b2fff", fontSize: 13, fontFamily: "var(--font-sans)", fontWeight: 600, borderRadius: 10 }}
        >
          <Sparkles className="size-4" />
          Generate
        </button>

        <button className="relative p-2 rounded-lg text-slate-400 hover:bg-white/5 transition-colors cursor-pointer">
          <Bell className="size-5" />
          <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-orange-400" />
        </button>
      </div>
    </header>
  );
}
