"use client";

import Link from "next/link";
import { ArrowLeft, Menu, Plus, Sparkles } from "lucide-react";
import { useSidebarStore } from "@/lib/stores/sidebarStore";
import { useHeaderStore } from "@/lib/stores/headerStore";
import NotificationDropdown from "./NotificationDropdown";
import ThemeToggle from "../ui/ThemeToggle";

export default function Header() {
  const toggle = useSidebarStore((s) => s.toggle);
  const pageName = useHeaderStore((s) => s.title);
  const subtitle = useHeaderStore((s) => s.subtitle);
  const onBack = useHeaderStore((s) => s.onBack);

  return (
    <header className="h-16 flex items-center justify-between px-4 lg:px-6 shrink-0" style={{ background: "var(--color-surface-900)", borderBottom: "1px solid var(--color-border)" }}>
      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          className="p-2 rounded-lg text-slate-400 hover:bg-(--hover-subtle) transition-colors cursor-pointer lg:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu className="size-5" />
        </button>
        {onBack ? (
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[13px] font-semibold cursor-pointer transition-all hover:opacity-70"
            style={{ fontFamily: "var(--font-sans)", color: "var(--color-off-white)" }}
          >
            <ArrowLeft size={16} />
            Back
          </button>
        ) : (
          <div>
            <h1
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                fontSize: 18,
                color: "var(--color-off-white)",
                lineHeight: 1.2,
              }}
            >
              {pageName}
            </h1>
            {subtitle && (
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 12,
                  color: "var(--color-muted)",
                  lineHeight: 1.3,
                }}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}
      </div>

      {!onBack && (
        <div className="flex items-center gap-2">
          <Link
            href="/create-post"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-slate-300 bg-[var(--color-surface-800)] cursor-pointer transition-all duration-200 hover:bg-[color-mix(in_srgb,var(--color-purple)_10%,transparent)] hover:text-white hover:border-[color-mix(in_srgb,var(--color-purple)_35%,transparent)]"
            style={{
              border: "1px solid var(--color-border2)",
              fontSize: 13,
              fontFamily: "var(--font-sans)",
              fontWeight: 500,
              borderRadius: 10,
            }}
          >
            <Plus className="size-4" />
            New Post
          </Link>

          <Link
            href="/ai-image-studio"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-white cursor-pointer transition-opacity hover:opacity-90"
            style={{
              background: "var(--color-purple)",
              fontSize: 13,
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              borderRadius: 10,
            }}
          >
            <Sparkles className="size-4" />
            Generate
          </Link>

          <ThemeToggle />
          <NotificationDropdown />
        </div>
      )}
    </header>
  );
}
