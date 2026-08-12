"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSWRConfig } from "swr";
import { useDraftPostStore } from "@/lib/stores/draftPostStore";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { createPortal } from "react-dom";
import CalendarDayTooltip from "./CalendarDayTooltip";
import PostViewDialog from "./PostViewDialog";
import type { PostViewPost } from "./PostViewDialog";
import type { ApiPost } from "@/types/posts";
import EditCaptionDialog from "./EditCaptionDialog";

export type PostType =
  | "scheduled"
  | "published"
  | "error"
  | "ai-draft"
  | "draft"
  | "ai-video";

export interface ScheduledPost {
  id: string;
  date: string; // "YYYY-MM-DD"
  label: string;
  title: string;
  type: PostType;
  color: string;
  dot: string;
}

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

type CalendarCell = {
  day: number;
  month: number;
  year: number;
  isCurrentMonth: boolean;
};

function toDateStr(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function buildCalendarWeeks(year: number, month: number): CalendarCell[][] {
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();
  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;

  const cells: CalendarCell[] = [];

  for (let i = firstDow - 1; i >= 0; i--)
    cells.push({
      day: daysInPrev - i,
      month: prevMonth,
      year: prevYear,
      isCurrentMonth: false,
    });

  for (let d = 1; d <= daysInMonth; d++)
    cells.push({ day: d, month, year, isCurrentMonth: true });

  let next = 1;
  while (cells.length % 7 !== 0)
    cells.push({
      day: next++,
      month: nextMonth,
      year: nextYear,
      isCurrentMonth: false,
    });

  const weeks: CalendarCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function groupByPlatform(posts: ScheduledPost[]) {
  const map = new Map<
    string,
    { label: string; color: string; dot: string; posts: ScheduledPost[] }
  >();
  for (const p of posts) {
    if (!map.has(p.label)) {
      map.set(p.label, {
        label: p.label,
        color: p.color,
        dot: p.dot,
        posts: [],
      });
    }
    map.get(p.label)!.posts.push(p);
  }
  return [...map.values()];
}

function DayCellPosts({
  posts,
  onPostClick,
  disabled,
}: {
  posts: ScheduledPost[];
  onPostClick: (id: string) => void;
  disabled?: boolean;
}) {
  const [anchor, setAnchor] = useState<DOMRect | null>(null);
  const [expandedPlatforms, setExpandedPlatforms] = useState<Set<string>>(
    new Set(),
  );
  const [expandedAnchor, setExpandedAnchor] = useState<{
    rect: DOMRect;
    label: string;
  } | null>(null);
  const groups = groupByPlatform(posts);

  // Show "+X more" only if more than 2 PLATFORMS
  const hasMoreThanTwoPlatforms = groups.length > 2;
  const visibleGroups = hasMoreThanTwoPlatforms ? groups.slice(0, 2) : groups;
  const hiddenGroups = hasMoreThanTwoPlatforms ? groups.slice(2) : [];
  const hiddenLabels = new Set(hiddenGroups.map((g) => g.label));
  const hiddenPosts = posts.filter((p) => hiddenLabels.has(p.label));

  const togglePlatform = (label: string, event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setExpandedPlatforms((prev) => {
      const next = new Set(prev);
      if (next.has(label)) {
        next.delete(label);
        setExpandedAnchor(null);
      } else {
        next.add(label);
        setExpandedAnchor({ rect, label });
      }
      return next;
    });
  };

  // Close expanded dropdowns when clicking outside
  useEffect(() => {
    if (expandedPlatforms.size === 0) return;

    const handleClick = () => {
      setExpandedPlatforms(new Set());
      setExpandedAnchor(null);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [expandedPlatforms.size]);

  const expandedGroup = expandedAnchor
    ? groups.find((g) => g.label === expandedAnchor.label)
    : null;

  return (
    <div
      className={`flex flex-col gap-1 ${disabled ? "opacity-40 pointer-events-none" : ""}`}
    >
      {visibleGroups.map((g) => {
        const hasMultiple = g.posts.length > 1;
        const isExpanded = expandedPlatforms.has(g.label);
        return (
          <div key={g.label} className="relative flex flex-col gap-0.5">
            <div
              onClick={(e) => {
                e.stopPropagation();
                if (hasMultiple) {
                  togglePlatform(g.label, e);
                } else {
                  setExpandedPlatforms(new Set());
                  setExpandedAnchor(null);
                  onPostClick(g.posts[0].id);
                }
              }}
              className="flex items-center gap-1 px-1.5 rounded-[4px] w-full overflow-hidden shrink-0 cursor-pointer hover:brightness-110 transition-all h-4.5"
              style={{ background: g.color }}
            >
              <span
                className="shrink-0 rounded-full size-1.25"
                style={{ background: g.dot }}
              />
              <span className="truncate flex-1 font-sans text-[10px] font-medium text-off-white">
                {g.label}
              </span>
              {hasMultiple && (
                <>
                  <span className="font-sans text-[9px] font-bold text-off-white opacity-80">
                    {g.posts.length}
                  </span>
                  {isExpanded ? (
                    <ChevronDown
                      size={10}
                      className="text-off-white shrink-0"
                    />
                  ) : (
                    <ChevronRight
                      size={10}
                      className="text-off-white shrink-0"
                    />
                  )}
                </>
              )}
            </div>
          </div>
        );
      })}
      {hasMoreThanTwoPlatforms && hiddenGroups.length > 0 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setAnchor(e.currentTarget.getBoundingClientRect());
          }}
          className="text-left hover:text-primary-soft pt-0.5 transition-colors flex items-center gap-0.5 font-sans text-[10px] text-muted3"
        >
          {hiddenGroups.length} more{" "}
          <ChevronRight size={12} className="pt-px" />
        </button>
      )}
      {anchor && (
        <CalendarDayTooltip
          posts={hiddenPosts}
          anchor={anchor}
          onClose={() => setAnchor(null)}
          onPostClick={onPostClick}
        />
      )}
      {expandedAnchor &&
        expandedGroup &&
        createPortal(
          <div
            className="fixed flex flex-col gap-0.5 rounded-lg p-1.5 overflow-y-auto max-w-40 max-h-38.75 bg-surface-800 border border-input-border shadow-[0_4px_16px_rgba(0,0,0,0.4)] z-100"
            style={{
              top: Math.min(
                expandedAnchor.rect.bottom + 2,
                window.innerHeight - 155,
              ),
              left: expandedAnchor.rect.left,
              minWidth: Math.max(expandedAnchor.rect.width, 120),
            }}
          >
            {expandedGroup.posts.map((post) => (
              <div
                key={post.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setExpandedPlatforms(new Set());
                  setExpandedAnchor(null);
                  onPostClick(post.id);
                }}
                className="flex items-center gap-1 px-1.5 rounded-[4px] cursor-pointer hover:brightness-125 transition-all bg-border h-4"
              >
                <span
                  className="rounded-full shrink-0 size-0.75"
                  style={{ background: expandedGroup.dot }}
                />
                <span className="truncate font-sans text-[9px] font-medium text-text-soft">
                  {post.title.startsWith(`${expandedGroup.label} — `)
                    ? post.title.slice(expandedGroup.label.length + 3)
                    : post.title || "No content"}
                </span>
              </div>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
}

interface ScheduleCalendarProps {
  posts: ScheduledPost[];
  postById?: Map<string, ApiPost>;
  viewDate?: Date;
  onViewDateChange?: (date: Date) => void;
  initialDate?: Date;
  isLoading?: boolean;
  onAddPost?: (date: string) => void;
}

export default function ScheduleCalendar({
  posts,
  postById,
  viewDate: viewDateProp,
  onViewDateChange,
  initialDate,
  isLoading,
  onAddPost,
}: ScheduleCalendarProps) {
  const [internalDate, setInternalDate] = useState(initialDate ?? new Date());
  const viewDate = viewDateProp ?? internalDate;
  const setViewDate = onViewDateChange ?? setInternalDate;
  const router = useRouter();
  const { mutate: globalMutate } = useSWRConfig();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [fetchedPost, setFetchedPost] = useState<PostViewPost | null>(null);
  const [editGroupId, setEditGroupId] = useState<string | null>(null);
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);

  const handlePostClick = (id: string) => {
    const p = postById?.get(id);
    if (!p) return;
    setFetchedPost({
      id: p.id,
      group: p.group,
      platform: p.integration.providerIdentifier,
      accountName: p.integration.name,
      accountPicture: p.integration.picture,
      media: p.media.map((m) => m.path).filter(Boolean),
      content: p.content,
      state: p.state,
      publishDate: p.publishDate,
    });
    setDialogOpen(true);
  };

  const handleEdit = (post: PostViewPost) => {
    if (!post.group) return;
    setDialogOpen(false);
    if (post.state.toUpperCase() === "PUBLISHED") {
      setEditGroupId(post.group);
    } else {
      useDraftPostStore.getState().clearDraft();
      useDraftPostStore.getState().setEditGroupId(post.group);
      useDraftPostStore
        .getState()
        .setEditPostIsLive(post.state.toUpperCase() === "DRAFT");
      useDraftPostStore.getState().setReturnPath("/schedule");
      router.push("/create-post");
    }
  };
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const weeks = buildCalendarWeeks(year, month);

  const postsByDate = posts.reduce<Record<string, ScheduledPost[]>>(
    (acc, p) => {
      (acc[p.date] ??= []).push(p);
      return acc;
    },
    {},
  );

  return (
    <>
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
      <div className="flex-1 rounded-xl overflow-hidden min-w-0 bg-surface-800 border border-border">
        {/* Month navigation */}
        <div className="flex items-center justify-between px-5 py-4 shrink-0">
          <button
            onClick={() => setViewDate(new Date(year, month - 1, 1))}
            className="flex items-center justify-center border border-border bg-dark4 size-10 rounded-lg cursor-pointer hover:bg-(--hover-subtle) transition-colors text-off-white"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="font-sans font-bold text-[15px] text-off-white">
            {MONTH_NAMES[month]} {year}
          </span>
          <button
            onClick={() => setViewDate(new Date(year, month + 1, 1))}
            className="flex items-center justify-center border border-border bg-dark4 size-10 rounded-lg cursor-pointer hover:bg-(--hover-subtle) transition-colors text-off-white"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-7 shrink-0">
          {WEEKDAYS.map((d) => (
            <div
              key={d}
              className="py-2 text-center font-sans text-[11px] font-semibold text-placeholder"
            >
              {d}
            </div>
          ))}
        </div>

        <div className="px-3 py-2 flex flex-col gap-2">
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-2 min-h-22.5">
              {week.map((cell, di) => {
                const dateStr = toDateStr(cell.year, cell.month, cell.day);
                const dayPosts = postsByDate[dateStr] ?? [];

                return (
                  <div
                    key={di}
                    className={`relative flex flex-col gap-0.5 p-1.5 overflow-hidden rounded-lg transition-all hover:brightness-90 border border-transparent ${cell.isCurrentMonth ? "bg-dark4 cursor-pointer" : "bg-dark3"}`}
                    onMouseEnter={() => cell.isCurrentMonth && setHoveredDate(dateStr)}
                    onMouseLeave={() => setHoveredDate(null)}
                  >
                    <div className="flex items-center justify-between mb-0.5 shrink-0">
                      <span
                        className={`flex items-center justify-center size-6 rounded-full text-[12px] font-medium font-sans ${cell.isCurrentMonth ? "text-off-white" : "text-placeholder"}`}
                      >
                        {cell.day}
                      </span>
                      {onAddPost && cell.isCurrentMonth && hoveredDate === dateStr && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddPost(dateStr);
                          }}
                          className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-semibold font-sans transition-all cursor-pointer hover:opacity-90"
                          style={{
                            background: "linear-gradient(106deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
                            color: "var(--color-on-primary)",
                          }}
                        >
                          + Add
                        </button>
                      )}
                    </div>
                    {isLoading ? (
                      cell.isCurrentMonth && (
                        <div className="flex flex-col gap-1">
                          <div
                            className="h-3.5 rounded animate-pulse"
                            style={{
                              background:
                                "linear-gradient(90deg, color-mix(in srgb,var(--color-off-white) 8%,transparent) 0%, color-mix(in srgb,var(--color-off-white) 18%,transparent) 50%, color-mix(in srgb,var(--color-off-white) 8%,transparent) 100%)",
                              backgroundSize: "200% 100%",
                              animation: "shimmer 1.5s ease-in-out infinite",
                              animationDelay: `${(wi * 7 + di) * 0.05}s`,
                            }}
                          />
                          {(wi + di) % 3 !== 0 && (
                            <div
                              className="h-3.5 rounded animate-pulse w-[85%]"
                              style={{
                                background:
                                  "linear-gradient(90deg, color-mix(in srgb,var(--color-off-white) 8%,transparent) 0%, color-mix(in srgb,var(--color-off-white) 18%,transparent) 50%, color-mix(in srgb,var(--color-off-white) 8%,transparent) 100%)",
                                backgroundSize: "200% 100%",
                                animation: "shimmer 1.5s ease-in-out infinite",
                                animationDelay: `${(wi * 7 + di) * 0.05 + 0.1}s`,
                              }}
                            />
                          )}
                        </div>
                      )
                    ) : (
                      <DayCellPosts
                        posts={dayPosts}
                        disabled={!cell.isCurrentMonth}
                        onPostClick={handlePostClick}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <PostViewDialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          post={fetchedPost ?? undefined}
          onEdit={handleEdit}
        />
        <EditCaptionDialog
          open={!!editGroupId}
          groupId={editGroupId}
          onClose={() => setEditGroupId(null)}
          onSuccess={() =>
            globalMutate(
              (key) => typeof key === "string" && key.startsWith("/posts"),
            )
          }
        />
      </div>
    </>
  );
}
