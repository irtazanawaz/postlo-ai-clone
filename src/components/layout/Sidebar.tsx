"use client";

import Link from "next/link";
import Image from "next/image";
import ThemeLogo from "@/components/ui/ThemeLogo";
import { usePathname, useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  X,
  Settings,
  LayoutDashboard,
  FileText,
  CalendarDays,
  Clapperboard,
  Images,
  type LucideIcon,
} from "lucide-react";
import { useAuthStore } from "@/lib/stores/authStore";
import { signOutAction } from "@/actions/auth";
import { cn } from "@/lib/utils";
import LogoutConfirmDialog from "@/components/ui/LogoutConfirmDialog";
import { useSidebarStore } from "@/lib/stores/sidebarStore";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { GoPencil } from "react-icons/go";
import type { IconType } from "react-icons";
import { FiLink } from "react-icons/fi";
import { BiPalette } from "react-icons/bi";
import { FaPenToSquare } from "react-icons/fa6";

type Badge = "new" | "ai" | "premium" | null;
type NavIconType = LucideIcon | IconType;

const NAV_SECTIONS: { label: string; items: { href: string; label: string; icon: NavIconType; badge: Badge }[] }[] = [
  {
    label: "WORKSPACE",
    items: [
      { href: "/overview", label: "Overview", icon: LayoutDashboard, badge: null },
    ],
  },
  {
    label: "CONTENT MANAGEMENT",
    items: [
      { href: "/create-post", label: "Create Post", icon: GoPencil, badge: "new" },
      { href: "/my-content", label: "My Content", icon: FileText, badge: null },
      { href: "/media-gallery", label: "Media Gallery", icon: Images, badge: null },
    ],
  },
  {
    label: "SOCIAL PUBLISHING",
    items: [
      { href: "/schedule", label: "Schedule", icon: CalendarDays, badge: null },
      { href: "/connected-accounts", label: "Connected Accounts", icon: FiLink, badge: null },
    ],
  },
  {
    label: "AI TOOLS",
    items: [
      { href: "/ai-post-writer", label: "AI Post Writer", icon: FaPenToSquare, badge: "ai" },
      { href: "/ai-image-studio", label: "AI Image Studio", icon: BiPalette, badge: "ai" },
      { href: "/ai-video-generator", label: "AI Video Generator", icon: Clapperboard, badge: "ai" },
    ],
  },
];

function BadgePill({ type }: { type: Badge }) {
  if (!type) return null;
  if (type === "new")
    return (
      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-primary text-on-primary">
        New
      </span>
    );
  if (type === "ai")
    return (
      <span
        className="text-[9px] font-bold px-2 py-0.5 rounded-full text-primary-soft"
        style={{
          background: "color-mix(in srgb,var(--color-primary) 15%,transparent)",
          border: "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
        }}
      >
        AI
      </span>
    );
  return null;
}

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isOpen, isCollapsed, close, toggleCollapse } = useSidebarStore();
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [prevUser, setPrevUser] = useState(user);
  const displayUser = loggingOut ? prevUser : user;

  const handleLogout = async () => {
    setPrevUser(user);
    setLoggingOut(true);
    await signOutAction().catch(() => { });
    clearAuth();
    router.push("/sign-in");
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOutsideClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setMenuOpen(false);
    }
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  const initials =
    displayUser?.name?.[0]?.toUpperCase() ?? displayUser?.email?.[0]?.toUpperCase() ?? "U";
  const displayName =
    [displayUser?.name, displayUser?.lastName].filter(Boolean).join(" ") || displayUser?.email || "User";
  const role = displayUser?.role ?? "Owner";
  const profileImage = displayUser?.pictureUrl ?? null;

  return (
    <>
      <div
        onClick={close}
        className={cn(
          "fixed inset-0 z-20 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 flex flex-col",
          "transition-all duration-300 ease-in-out",
          "lg:static lg:z-auto lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          isCollapsed ? "lg:w-16" : "w-60 lg:w-60",
        )}
        style={{ background: "var(--color-surface-900)", borderRight: "1px solid var(--color-border)" }}
      >
        <div className="h-16 flex items-center justify-between px-4 shrink-0" style={{ borderBottom: "1px solid var(--color-border)" }}>
          {!isCollapsed && (
            <a href="/" className="flex items-center gap-1.5">
              <ThemeLogo
                alt="Postlo"
                height={22}
              />
              <span className="size-1.5 rounded-full bg-[#22D46B] shadow-[0_0_6px_#22D46B]" />
            </a>
          )}
          <button
            onClick={() => {
              close();
              toggleCollapse();
            }}
            className={cn(
              "p-1.5 rounded-md transition-colors cursor-pointer lg:flex hidden hover:bg-(--hover-subtle) text-muted",
              "border border-(--color-border2)",
              isCollapsed && "mx-auto",
            )}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight className="size-5 text-[var(--color-off-white)]" />
            ) : (
              <ChevronLeft className="size-5 text-[var(--color-off-white)]" />
            )}
          </button>
          <button
            onClick={close}
            className="p-1.5 rounded-lg hover:bg-(--hover-subtle) transition-colors cursor-pointer lg:hidden text-muted"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2.5 flex flex-col gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {NAV_SECTIONS.map(({ label, items }) => (
            <div key={label}>
              {!isCollapsed && (
                <p className="px-2 mb-1.5 text-[10px] font-semibold tracking-[1.5px]" style={{ color: "var(--color-primary-soft)" }}>
                  {label}
                </p>
              )}
              <div className="flex flex-col gap-0.5">
                {items.map(({ href, label: itemLabel, icon: NavIcon, badge }) => {
                  const active = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={close}
                      title={isCollapsed ? itemLabel : undefined}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-[10px] transition-colors text-[13px] border",
                        active
                          ? "bg-primary/15 border-primary/20 font-medium text-(--color-icon-default)"
                          : "border-transparent text-off-white font-normal hover:bg-(--hover-subtle)",
                        isCollapsed && "lg:justify-center lg:px-0",
                      )}
                    >
                      <NavIcon
                        className="size-4 shrink-0"
                        style={{ color: active ? "var(--color-icon-default)" : "var(--color-off-white)" }}
                      />
                      <span
                        className={cn(
                          "flex-1 flex items-center justify-between whitespace-nowrap overflow-hidden transition-all duration-200",
                          isCollapsed ? "lg:hidden lg:w-0" : "w-auto",
                        )}
                      >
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

        {/* <div className="sm:hidden px-2.5 flex flex-col gap-2">
          <button className="flex items-center justify-center gap-1.5 w-full py-2 rounded-[10px] transition-colors hover:bg-(--hover-subtle) cursor-pointer border border-white/10 text-[13px] font-medium text-off-white">
            <Plus className="size-4" /> New Post
          </button>
          <button className="flex items-center justify-center gap-1.5 w-full py-2 rounded-[10px] cursor-pointer transition-opacity hover:opacity-90 bg-primary text-[13px] font-semibold text-on-primary">
            <img src="/icons/✨.png" alt="" width={16} height={16} /> Generate
          </button>
        </div> */}

        <div
          ref={menuRef}
          className="shrink-0 p-3 flex flex-col gap-3"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          {/* Media Credits — disabled for now
          {!isCollapsed && (
            <div className="flex flex-col gap-2.5">
              <p className="px-1 text-[10px] font-semibold tracking-[1.5px]" style={{ color: "var(--color-primary-soft)" }}>
                MEDIA CREDITS
              </p>
              <div>
                <div className="flex items-center justify-between mb-1.5 px-1 text-[11px] text-muted2">
                  <div className="flex items-center gap-1">
                    <span>🎬</span>
                    <span>Video Credits</span>
                  </div>
                  <span>31/50</span>
                </div>
                <ProgressBar
                  value={31}
                  max={50}
                  gradient="linear-gradient(90deg,#22D46B,#00C8FF)"
                  height={4}
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5 px-1 text-[11px] text-muted2">
                  <div className="flex items-center gap-1">
                    <span>🖼️</span>
                    <span>Image Credits</span>
                  </div>
                  <span>42/50</span>
                </div>
                <ProgressBar
                  value={42}
                  max={50}
                  gradient="linear-gradient(90deg,var(--color-primary),#3B8BFF)"
                  height={4}
                />
              </div>
            </div>
          )}
          */}
          <div className="bg-[var(--color-dark3)] border border-[var(--color-border)] rounded-lg p-1">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className={cn(
                "flex items-center gap-2.5 px-1 w-full transition-colors py-1",
                isCollapsed && "lg:justify-center lg:px-0",
              )}
            >
              <div
                className="size-7 rounded-full flex items-center justify-center text-on-primary text-xs font-bold shrink-0 overflow-hidden capitalize"
                style={{
                  background: profileImage
                    ? "transparent"
                    : "linear-gradient(to bottom right, var(--color-primary), #FF6B4A)",
                }}
              >
                {profileImage ? (
                  <Image
                    src={profileImage}
                    alt={displayName}
                    width={28}
                    height={28}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                ) : (
                  initials
                )}
              </div>
              <div
                className={cn(
                  "flex-1 min-w-0 text-left transition-all duration-200",
                  isCollapsed ? "lg:hidden" : "block",
                )}
              >
                <p className="text-xs font-semibold text-off-white">
                  {displayName}
                </p>
                <p className="text-[10px] text-[#00D4C8]">{role}</p>
              </div>
              {!isCollapsed && (
                <ChevronUp
                  size={14}
                  className="text-[var(--color-muted3)] shrink-0"
                  style={{
                    transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.45s cubic-bezier(0.4,0,0.2,1)",
                  }}
                />
              )}
            </button>

            <div
              className="flex flex-col gap-0.5 overflow-hidden"
              style={{
                maxHeight: menuOpen ? 120 : 0,
                opacity: menuOpen ? 1 : 0,
                paddingTop: menuOpen ? 4 : 0,
                transition:
                  "max-height 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease, padding-top 0.45s cubic-bezier(0.4,0,0.2,1)",
              }}
            >
              <button
                onClick={() => {
                  setMenuOpen(false);
                  router.push("/settings");
                }}
                className={cn(
                  "group flex items-center gap-3 px-3 py-2.5 rounded-lg text-[var(--color-muted3)] hover:text-(--color-icon-default) hover:bg-primary/15 border border-transparent hover:border-primary/20 transition-colors cursor-pointer text-[13px]",
                  isCollapsed && "lg:justify-center lg:px-2",
                )}
                title={isCollapsed ? "Settings" : undefined}
              >
                <Settings
                  size={18}
                  className="text-[var(--color-muted3)] group-hover:text-(--color-icon-default) shrink-0"
                />
                {!isCollapsed && "Settings"}
              </button>
              <button
                onClick={() => setLogoutConfirmOpen(true)}
                className={cn(
                  "group flex items-center gap-3 px-3 py-2.5 rounded-lg text-[var(--color-muted3)] hover:text-(--color-icon-default) hover:bg-primary/15 border border-transparent hover:border-primary/20 transition-colors cursor-pointer text-[13px]",
                  isCollapsed && "lg:justify-center lg:px-2",
                )}
                title={isCollapsed ? "Logout" : undefined}
              >
                <RiLogoutCircleRLine
                  size={18}
                  className="text-[var(--color-muted3)] group-hover:text-(--color-icon-default) shrink-0"
                />
                {!isCollapsed && "Logout"}
              </button>
            </div>
          </div>
        </div>
      </aside>
      <LogoutConfirmDialog
        open={logoutConfirmOpen}
        isLoading={loggingOut}
        onClose={() => setLogoutConfirmOpen(false)}
        onConfirm={handleLogout}
      />
    </>
  );
}
