"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bell,
  CheckCheck,
  Users,
  CreditCard,
  Image,
  Calendar,
} from "lucide-react";
import useToggle from "@/lib/hooks/useToggle";

type NotificationType = "post" | "team" | "billing" | "schedule" | "media";

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  read: boolean;
}


const TYPE_CONFIG: Record<
  NotificationType,
  { icon: React.ElementType; color: string; bg: string }
> = {
  post: { icon: Calendar, color: "var(--color-primary-soft)", bg: "color-mix(in srgb,var(--color-primary) 12%,transparent)" },
  team: { icon: Users, color: "#28C76F", bg: "rgba(40,199,111,0.12)" },
  billing: { icon: CreditCard, color: "#FF9F43", bg: "rgba(255,159,67,0.12)" },
  schedule: { icon: Calendar, color: "#00CFE8", bg: "rgba(0,207,232,0.12)" },
  media: { icon: Image, color: "#EA5455", bg: "rgba(234,84,85,0.12)" },
};

function NotificationItem({ item }: { item: Notification }) {
  const { icon: Icon, color, bg } = TYPE_CONFIG[item.type];

  return (
    <div
      className="flex items-start gap-3 px-4 py-3 cursor-pointer transition-all hover:bg-(--hover-subtle)"
      style={{ borderBottom: "1px solid var(--color-border)" }}
    >
      <div
        className="shrink-0 flex items-center justify-center rounded-full mt-0.5"
        style={{ width: 34, height: 34, background: bg }}
      >
        <Icon size={15} style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p
            className="truncate"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--color-off-white)",
            }}
          >
            {item.title}
          </p>
          <span
            className="shrink-0"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 11,
              color: "var(--color-muted)",
            }}
          >
            {item.time}
          </span>
        </div>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 12,
            color: "var(--color-muted3)",
            lineHeight: "18px",
            marginTop: 2,
          }}
        >
          {item.message}
        </p>
      </div>
      {!item.read && (
        <div
          className="shrink-0 mt-1.5 size-2 rounded-full"
          style={{ background: "var(--color-primary)" }}
        />
      )}
    </div>
  );
}

export default function NotificationDropdown() {
  const { isOpen, toggle, close } = useToggle();
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const unreadCount = 0;

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={toggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="icon-btn relative flex items-center justify-center cursor-pointer transition-all shrink-0"
        style={{
          width: 34,
          height: 34,
          borderRadius: 9,
          background: isOpen
            ? "color-mix(in srgb,var(--color-primary) 12%,transparent)"
            : hovered
              ? "color-mix(in srgb,var(--color-primary) 8%,transparent)"
              : "var(--color-surface-800)",
          border: `1px solid ${isOpen ? "color-mix(in srgb,var(--color-primary) 30%,transparent)" : hovered ? "color-mix(in srgb,var(--color-primary) 20%,transparent)" : "var(--color-border)"}`,
        }}
      >
        <Bell
          className="size-4"
          style={{
            color: isOpen || hovered ? "var(--color-primary-soft)" : "var(--color-muted2)",
            transition: "color 0.15s ease",
          }}
        />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 size-2 rounded-full bg-[#FF6B4A]" />
        )}
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-11 flex flex-col overflow-hidden w-[calc(100vw-32px)] sm:w-90"
          style={{
            background: "var(--color-dark2)",
            border: "1px solid var(--color-border)",
            borderRadius: 12,
            boxShadow: "var(--shadow-popover)",
            zIndex: 50,
            animation: "fadeSlideDown 0.18s ease",
          }}
        >
          <div
            className="flex items-center justify-between px-4 py-3.5"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <div className="flex items-center gap-2">
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--color-off-white)",
                }}
              >
                Notifications
              </p>
              {unreadCount > 0 && (
                <span
                  className="flex items-center justify-center text-[10px] font-bold px-1.5 rounded-full"
                  style={{
                    background: "var(--color-primary)",
                    color: "var(--color-on-primary)",
                    minWidth: 18,
                    height: 18,
                  }}
                >
                  {unreadCount}
                </span>
              )}
            </div>
            <button
              className="flex items-center gap-1.5 text-[12px] cursor-pointer transition-all hover:opacity-70"
              style={{
                fontFamily: "var(--font-sans)",
                color: "var(--color-primary-soft)",
                fontWeight: 500,
              }}
            >
              <CheckCheck size={13} />
              Mark all read
            </button>
          </div>

          <div className="flex flex-col items-center justify-center py-12 px-6 text-center gap-3">
            <div
              className="flex items-center justify-center rounded-2xl mb-1"
              style={{
                width: 52, height: 52,
                background: "color-mix(in srgb,var(--color-primary) 12%,transparent)",
                border: "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
              }}
            >
              <Bell size={22} style={{ color: "var(--color-primary-soft)" }} />
            </div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 700, background: "linear-gradient(99.02deg,#FF6B4A 0%,#FFB347 50%,#7B2FFF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Coming Soon
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--color-muted3)", lineHeight: 1.6, maxWidth: 220 }}>
              Real-time notifications are on the way. You'll be notified here about posts, team activity, and more.
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </div>
  );
}
