"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MoreVertical } from "lucide-react";

export interface DropdownMenuItem {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: "default" | "danger";
  dividerAbove?: boolean;
}

interface DropdownMenuProps {
  items: DropdownMenuItem[];
  menuWidth?: number;
  menuHeight?: number;
}

export default function DropdownMenu({
  items,
  menuWidth = 188,
  menuHeight = 120,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const firstItemRef = useRef<HTMLButtonElement | null>(null);
  const [pos, setPos] = useState<{
    top?: number;
    bottom?: number;
    left: number;
  } | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      setPos(null);
      return;
    }

    const update = () => {
      const btn = btnRef.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const gap = 8;
      const spaceDown = window.innerHeight - r.bottom;
      const placement: "down" | "up" = spaceDown < menuHeight ? "up" : "down";
      const left = Math.min(
        Math.max(8, r.right - menuWidth),
        window.innerWidth - menuWidth - 8,
      );
      if (placement === "down") setPos({ top: r.bottom + gap, left });
      else setPos({ bottom: window.innerHeight - (r.top - gap), left });
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, menuWidth, menuHeight]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target instanceof Node)) return;
      if (rootRef.current?.contains(e.target)) return;
      if (menuRef.current?.contains(e.target)) return;
      setOpen(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    setTimeout(() => firstItemRef.current?.focus(), 0);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center justify-center size-8 rounded-lg cursor-pointer transition-all hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B2FFF]/60"
        style={{ color: "#8A88A0" }}
      >
        <MoreVertical size={16} />
      </button>

      {open &&
        pos &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            className="rounded-xl overflow-hidden p-1"
            style={{
              position: "fixed",
              zIndex: 50,
              top: pos.top,
              bottom: pos.bottom,
              left: pos.left,
              width: menuWidth,
              background: "#1E1E2E",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "0 14px 40px rgba(0,0,0,0.55)",
            }}
          >
            {items.map((item, i) => (
              <div key={item.label}>
                {item.dividerAbove && (
                  <div
                    className="my-1 h-px"
                    style={{ background: "rgba(255,255,255,0.08)" }}
                  />
                )}
                <button
                  ref={i === 0 ? firstItemRef : undefined}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    item.onClick();
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 text-left px-3 py-2 rounded-lg text-[13px] cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 ${
                    item.variant === "danger"
                      ? "hover:bg-[#FF4C51]/10 focus-visible:ring-[#FF4C51]/40"
                      : "hover:bg-white/5 focus-visible:ring-[#7B2FFF]/50"
                  }`}
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: item.variant === "danger" ? "#FF4C51" : "#CFD3EC",
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              </div>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
}
