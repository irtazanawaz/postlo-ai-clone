"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebarStore } from "@/store/sidebarStore";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/generate", label: "Generate", icon: Sparkles },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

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
          "fixed inset-y-0 left-0 z-30 flex flex-col bg-surface-900 border-r border-white/5",
          "transition-all duration-300 ease-in-out",
          "lg:static lg:z-auto lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          isCollapsed ? "lg:w-16" : "w-64 lg:w-60"
        )}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/5 shrink-0">
          {!isCollapsed && (
            <Image src="/images/Logo.png" alt="Postlo AI" width={120} height={28} className="object-contain" />
          )}

          <button
            onClick={() => { close(); toggleCollapse(); }}
            className={cn(
              "p-1.5 rounded-lg text-slate-400 hover:bg-white/5 hover:text-slate-200 transition-colors cursor-pointer",
              "lg:flex hidden",
              isCollapsed && "mx-auto"
            )}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
          </button>

          <button
            onClick={close}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-white/5 hover:text-slate-200 transition-colors cursor-pointer lg:hidden"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={close}
                title={isCollapsed ? label : undefined}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-primary-600/20 text-primary-400"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200",
                  isCollapsed && "lg:justify-center lg:px-0"
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span
                  className={cn(
                    "transition-all duration-200 whitespace-nowrap overflow-hidden",
                    isCollapsed ? "lg:hidden lg:w-0" : "w-auto"
                  )}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/5 p-3 shrink-0">
          <div
            className={cn(
              "flex items-center gap-3 px-2 py-2 rounded-lg",
              isCollapsed && "lg:justify-center lg:px-0"
            )}
          >
            <div className="size-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-semibold shrink-0">
              U
            </div>
            <div
              className={cn(
                "flex-1 min-w-0 transition-all duration-200",
                isCollapsed ? "lg:hidden" : "block"
              )}
            >
              <p className="text-sm font-medium text-slate-200 truncate">User</p>
              <p className="text-xs text-slate-500 truncate">user@example.com</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
