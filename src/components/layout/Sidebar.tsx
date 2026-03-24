"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PenLine,
  Sparkles,
  ImageIcon,
  Film,
  Images,
  CalendarDays,
  Link2,
  BarChart2,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebarStore } from "@/store/sidebarStore";

type Badge = "new" | "ai" | "premium" | null;

const NAV_SECTIONS = [
  {
    label: "WORKSPACE",
    items: [
      { href: "/overview",     label: "Overview",       icon: LayoutDashboard, badge: null           },
      { href: "/create-post",  label: "Create Post",    icon: PenLine,         badge: "new" as Badge },
    ],
  },
  {
    label: "AI TOOLS",
    items: [
      { href: "/ai-writer",  label: "AI Post Writer",     icon: Sparkles,  badge: "ai" as Badge },
      { href: "/ai-image",   label: "AI Image Studio",    icon: ImageIcon, badge: "ai" as Badge },
      { href: "/ai-video",   label: "AI Video Generator", icon: Film,      badge: "ai" as Badge },
      { href: "/ai-gallery", label: "AI Media Gallery",   icon: Images,    badge: null          },
    ],
  },
  {
    label: "PUBLISHING",
    items: [
      { href: "/schedule",  label: "Schedule",           icon: CalendarDays, badge: null },
      { href: "/accounts",  label: "Connected Accounts", icon: Link2,        badge: null },
      { href: "/analytics", label: "Analytics",          icon: BarChart2,    badge: null },
    ],
  },
];

function BadgePill({ type }: { type: Badge }) {
  if (!type) return null;
  if (type === "new")
    return <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(34,212,107,0.15)", color: "#22D46B" }}>New</span>;
  if (type === "ai")
    return <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(123,47,255,0.2)", color: "#B78FFF" }}>AI</span>;
  return null;
}

export default function Sidebar() {
  const pathname = usePathname();
  const { isOpen, isCollapsed, close, toggleCollapse } = useSidebarStore();

  return (
    <>
      <div
        onClick={close}
        className={cn(
          "fixed inset-0 z-20 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 flex flex-col border-r",
          "transition-all duration-300 ease-in-out",
          "lg:static lg:z-auto lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          isCollapsed ? "lg:w-16" : "w-60 lg:w-60"
        )}
        style={{ background: "#13131f", borderColor: "rgba(255,255,255,0.05)" }}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          {!isCollapsed && (
            <div className="flex items-center gap-1.5">
              <Image src="/images/Logo.png" alt="Postlo" width={90} height={22} className="object-contain" />
              <span className="size-1.5 rounded-full" style={{ background: "#22D46B", boxShadow: "0 0 6px #22D46B" }} />
            </div>
          )}
          <button
            onClick={() => { close(); toggleCollapse(); }}
            className={cn(
              "p-1.5 rounded-md transition-colors cursor-pointer border border-[#FFFFFF1C] lg:flex hidden hover:bg-white/5",
              isCollapsed && "mx-auto"
            )}
            style={{ color: "#6b6880" }}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronRight className="size-5 text-[#F0EEF8]" /> : <ChevronLeft className="size-5 text-[#F0EEF8]" />}
          </button>
          <button
            onClick={close}
            className="p-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer lg:hidden"
            style={{ color: "#6b6880" }}
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2.5 flex flex-col gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {NAV_SECTIONS.map(({ label, items }) => (
            <div key={label}>
              {!isCollapsed && (
                <p className="px-2 mb-1.5 text-[10px] font-semibold tracking-[1.5px]" style={{ color: "#6b6880", fontFamily: "var(--font-sans)" }}>
                  {label}
                </p>
              )}
              <div className="flex flex-col gap-0.5">
                {items.map(({ href, label: itemLabel, icon: Icon, badge }) => {
                  const active = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={close}
                      title={isCollapsed ? itemLabel : undefined}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-[10px] transition-colors text-[13px]",
                        active ? "font-medium" : "font-normal hover:bg-white/5",
                        isCollapsed && "lg:justify-center lg:px-0"
                      )}
                      style={{
                        background: active ? "rgba(123,47,255,0.15)" : undefined,
                        border: active ? "1px solid rgba(123,47,255,0.2)" : "1px solid transparent",
                        color: active ? "#F0EEF8" : "#8A88A0",
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      <Icon className="size-4 shrink-0" style={{ color: active ? "#F0EEF8" : "#8A88A0" }} />
                      <span className={cn("flex-1 flex items-center justify-between whitespace-nowrap overflow-hidden transition-all duration-200", isCollapsed ? "lg:hidden lg:w-0" : "w-auto")}>
                        {itemLabel}
                        <BadgePill type={badge} />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="sm:hidden px-2.5 flex flex-col gap-2">
          <button className="flex items-center justify-center gap-1.5 w-full py-2 rounded-[10px] transition-colors hover:bg-white/5 cursor-pointer"
            style={{ border: "1px solid rgba(255,255,255,0.1)", fontSize: 13, fontFamily: "var(--font-sans)", fontWeight: 500, color: "#f0eef8" }}>
            <Plus className="size-4" /> New Post
          </button>
          <button className="flex items-center justify-center gap-1.5 w-full py-2 rounded-[10px] cursor-pointer transition-opacity hover:opacity-90"
            style={{ background: "#7b2fff", fontSize: 13, fontFamily: "var(--font-sans)", fontWeight: 600, color: "#fff" }}>
            <Sparkles className="size-4" /> Generate
          </button>
        </div>

        {/* Credits + User */}
        <div className="shrink-0 p-3 flex flex-col gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          {!isCollapsed && (
            <div>
              <div className="flex items-center justify-between mb-1.5 px-1">
                <div className="flex items-center gap-1" style={{ color: "#9a98aa", fontSize: 11, fontFamily: "var(--font-sans)" }}>
                  <span>🎬</span>
                  <span>Video Credits</span>
                </div>
                <span style={{ fontSize: 11, color: "#9a98aa", fontFamily: "var(--font-sans)" }}>31/50</span>
              </div>
              <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div className="h-full rounded-full" style={{ width: "62%", background: "linear-gradient(90deg,#22D46B,#00C8FF)" }} />
              </div>
            </div>
          )}

          <div className={cn("flex items-center gap-2.5 px-1", isCollapsed && "lg:justify-center lg:px-0")}>
            <div className="size-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ background: "linear-gradient(135deg,#7B2FFF,#FF6B4A)" }}>
              S
            </div>
            <div className={cn("flex-1 min-w-0 transition-all duration-200", isCollapsed ? "lg:hidden" : "block")}>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#f0eef8", fontFamily: "var(--font-sans)" }}>Sara Mitchell</p>
              <p style={{ fontSize: 10, color: "#6b6880", fontFamily: "var(--font-sans)" }}>Creator Plan</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
