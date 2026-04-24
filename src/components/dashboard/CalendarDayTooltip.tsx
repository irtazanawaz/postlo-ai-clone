"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import type { ScheduledPost } from "./ScheduleCalendar";

interface Props {
  posts: ScheduledPost[];
  anchor: DOMRect;
  onClose: () => void;
  onPostClick?: (id: string) => void;
}

export default function CalendarDayTooltip({ posts, anchor, onClose, onPostClick }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const TOOLTIP_H = 240;
  const spaceBelow = window.innerHeight - anchor.bottom;
  const above = spaceBelow < TOOLTIP_H;
  const top = above ? anchor.top - 8 : anchor.bottom + 8;
  const left = Math.max(8, Math.min(anchor.left, window.innerWidth - 216));

  return createPortal(
    <div
      ref={ref}
      className="fixed rounded-xl min-w-[200px] max-w-[220px]"
      style={{
        top,
        left,
        zIndex: 10,
        transform: above ? "translateY(-100%)" : undefined,
        background: "#1E1E2E",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
      }}
    >
      {/* Arrow */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ [above ? "bottom" : "top"]: -14, transform: `translateX(-50%) ${above ? "rotate(180deg)" : ""}` }}
      >
        <Image src="/images/tooltip-icon.png" alt="" width={20} height={10} />
      </div>

      <div className="p-2 flex flex-col gap-1.5 max-h-50 overflow-y-auto">
        {posts.map(post => (
          <div
            key={post.id}
            className="flex items-center gap-1.5 px-2 py-1 rounded-[6px]"
            style={{ background: post.color }}
            onClick={() => onPostClick?.(post.id)}
          >
            <span className="rounded-full shrink-0" style={{ width: 5, height: 5, background: post.dot }} />
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, color: "#F0EEF8" }}>
              {post.label}
            </span>
          </div>
        ))}
      </div>
    </div>,
    document.body
  );
}
