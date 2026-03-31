"use client";

import Link from "next/link";
import { Bell, Menu, Plus, Sparkles } from "lucide-react";
import { useSidebarStore } from "@/lib/stores/sidebarStore";
import { useHeaderStore } from "@/lib/stores/headerStore";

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
          <h1 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: 18, color: "#F0EEF8", lineHeight: 1.2 }}>
            {pageName}
          </h1>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#6b6880", lineHeight: 1.3 }}>
            {getFormattedDate()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link href="/create-post"
          className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-slate-300 bg-[#1E1E2E] cursor-pointer transition-colors hover:bg-white/5"
          style={{ border: "1px solid rgba(255,255,255,0.1)", fontSize: 13, fontFamily: "var(--font-sans)", fontWeight: 500, borderRadius: 10 }}
        >
          <Plus className="size-4" />
          New Post
        </Link>

        <Link href="/ai-image-studio"
          className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-white cursor-pointer transition-opacity hover:opacity-90"
          style={{ background: "#7b2fff", fontSize: 13, fontFamily: "var(--font-sans)", fontWeight: 600, borderRadius: 10 }}
        >
          <Sparkles className="size-4" />
          Generate
        </Link>

        <button className="relative flex items-center justify-center cursor-pointer transition-colors hover:bg-white/5 shrink-0" style={{ width: 34, height: 34, background: "#1E1E2E", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 9 }}>
          <Bell className="size-4" style={{ color: "#9A98AA" }} />
          <span className="absolute top-1 right-1 size-2 rounded-full bg-[#FF6B4A]" />
        </button>
      </div>
    </header>
  );
}
