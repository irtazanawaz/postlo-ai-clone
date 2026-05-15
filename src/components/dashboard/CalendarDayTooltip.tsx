"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { ScheduledPost } from "./ScheduleCalendar";

interface Props {
  posts: ScheduledPost[];
  anchor: DOMRect;
  onClose: () => void;
  onPostClick?: (id: string) => void;
}

interface GroupedPosts {
  platform: string;
  color: string;
  dot: string;
  posts: ScheduledPost[];
}

function groupPostsByPlatform(posts: ScheduledPost[]): GroupedPosts[] {
  const map = new Map<string, GroupedPosts>();

  for (const post of posts) {
    if (!map.has(post.label)) {
      map.set(post.label, {
        platform: post.label,
        color: post.color,
        dot: post.dot,
        posts: [],
      });
    }
    map.get(post.label)!.posts.push(post);
  }

  return Array.from(map.values());
}

export default function CalendarDayTooltip({
  posts,
  anchor,
  onClose,
  onPostClick,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [expandedPlatforms, setExpandedPlatforms] = useState<Set<string>>(
    new Set(),
  );

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const togglePlatform = (platform: string) => {
    setExpandedPlatforms((prev) => {
      const next = new Set(prev);
      if (next.has(platform)) {
        next.delete(platform);
      } else {
        next.add(platform);
      }
      return next;
    });
  };

  const groupedPosts = groupPostsByPlatform(posts);

  const TOOLTIP_H = 240;
  const spaceBelow = window.innerHeight - anchor.bottom;
  const above = spaceBelow < TOOLTIP_H;
  const top = above ? anchor.top - 8 : anchor.bottom + 8;
  const left = Math.max(8, Math.min(anchor.left, window.innerWidth - 216));

  return createPortal(
    <div
      ref={ref}
      className="fixed rounded-xl min-w-[200px] max-w-[200px]"
      style={{
        top,
        left,
        zIndex: 10,
        transform: above ? "translateY(-100%)" : undefined,
        background: "var(--color-surface-800)",
        border: "1px solid var(--color-input-border)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
      }}
    >
      {/* Arrow */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          [above ? "bottom" : "top"]: -14,
          transform: `translateX(-50%) ${above ? "rotate(180deg)" : ""}`,
        }}
      >
        <Image src="/images/tooltip-icon.png" alt="" width={20} height={10} />
      </div>

      <div className="p-2 flex flex-col gap-1.5 max-h-60 overflow-y-auto">
        {groupedPosts.map((group) => {
          const isExpanded = expandedPlatforms.has(group.platform);
          const hasMultiple = group.posts.length > 1;

          return (
            <div key={group.platform} className="flex flex-col gap-1">
              {/* Platform Header */}
              <div
                className="flex items-center gap-1.5 px-2 py-1.5 rounded-[6px] cursor-pointer hover:brightness-110 transition-all"
                style={{ background: group.color }}
                onClick={() => {
                  if (hasMultiple) {
                    togglePlatform(group.platform);
                  } else {
                    onPostClick?.(group.posts[0].id);
                  }
                }}
              >
                <span
                  className="rounded-full shrink-0"
                  style={{ width: 5, height: 5, background: group.dot }}
                />
                <span
                  className="flex-1"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--color-off-white)",
                  }}
                >
                  {group.platform}
                </span>
                {hasMultiple && (
                  <>
                    <span
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 10,
                        fontWeight: 600,
                        color: "var(--color-off-white)",
                        opacity: 0.7,
                      }}
                    >
                      {group.posts.length}
                    </span>
                    {isExpanded ? (
                      <ChevronDown size={14} style={{ color: "var(--color-off-white)" }} />
                    ) : (
                      <ChevronRight size={14} style={{ color: "var(--color-off-white)" }} />
                    )}
                  </>
                )}
              </div>

              {/* Expanded Posts */}
              {isExpanded && hasMultiple && (
                <div className="flex flex-col gap-1">
                  {group.posts.map((post, index) => (
                    <div
                      key={post.id}
                      className="flex items-center gap-1.5 px-2 py-1 rounded-[6px] cursor-pointer hover:brightness-110 transition-all"
                      style={{ background: "var(--color-border)" }}
                      onClick={() => onPostClick?.(post.id)}
                    >
                      <span
                        className="rounded-full shrink-0"
                        style={{ width: 4, height: 4, background: group.dot }}
                      />
                      <span
                        className="truncate capitalize "
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontSize: 10,
                          fontWeight: 500,
                          color: "var(--color-text-soft)",
                        }}
                      >
                        {(post.title.startsWith(`${group.platform} — `)
                          ? post.title.slice(group.platform.length + 3)
                          : post.title) || `Post ${index + 1}`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>,
    document.body,
  );
}
