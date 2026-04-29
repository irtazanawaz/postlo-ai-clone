"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { createPortal } from "react-dom";
import CalendarDayTooltip from "./CalendarDayTooltip";
import PostViewDialog, { DUMMY_POST_VIEW } from "./PostViewDialog";
import type { PostViewPost } from "./PostViewDialog";


export type PostType = "scheduled" | "published" | "error" | "ai-draft" | "draft" | "ai-video";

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
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];


type CalendarCell = { day: number; month: number; year: number; isCurrentMonth: boolean };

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
    cells.push({ day: daysInPrev - i, month: prevMonth, year: prevYear, isCurrentMonth: false });

  for (let d = 1; d <= daysInMonth; d++)
    cells.push({ day: d, month, year, isCurrentMonth: true });

  let next = 1;
  while (cells.length % 7 !== 0)
    cells.push({ day: next++, month: nextMonth, year: nextYear, isCurrentMonth: false });

  const weeks: CalendarCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}


function PlatformChip({ label, color, dot, onClick }: { label: string; color: string; dot: string; onClick: () => void }) {
  return (
    <div
      onClick={e => { e.stopPropagation(); onClick(); }}
      className="flex items-center gap-1 px-1.5 rounded-[4px] w-full overflow-hidden shrink-0 cursor-pointer hover:brightness-110 transition-all"
      style={{ background: color, height: 18 }}
    >
      <span className="shrink-0 rounded-full" style={{ width: 5, height: 5, background: dot }} />
      <span className="truncate" style={{ fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: 500, color: "#F0EEF8" }}>
        {label}
      </span>
    </div>
  );
}

function groupByPlatform(posts: ScheduledPost[]) {
  const map = new Map<string, { label: string; color: string; dot: string; posts: ScheduledPost[] }>();
  for (const p of posts) {
    if (!map.has(p.label)) {
      map.set(p.label, { label: p.label, color: p.color, dot: p.dot, posts: [] });
    }
    map.get(p.label)!.posts.push(p);
  }
  return [...map.values()];
}

function DayCellPosts({ posts, onPostClick }: { posts: ScheduledPost[]; onPostClick: (id: string) => void }) {
  const [anchor, setAnchor] = useState<DOMRect | null>(null);
  const [expandedPlatforms, setExpandedPlatforms] = useState<Set<string>>(new Set());
  const [expandedAnchor, setExpandedAnchor] = useState<{ rect: DOMRect; label: string } | null>(null);
  const groups = groupByPlatform(posts);
  
  // Show "+X more" only if more than 2 PLATFORMS
  const hasMoreThanTwoPlatforms = groups.length > 2;
  const visibleGroups = hasMoreThanTwoPlatforms ? groups.slice(0, 2) : groups;
  const hiddenGroups = hasMoreThanTwoPlatforms ? groups.slice(2) : [];
  const hiddenLabels = new Set(hiddenGroups.map(g => g.label));
  const hiddenPosts = posts.filter(p => hiddenLabels.has(p.label));

  const togglePlatform = (label: string, event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setExpandedPlatforms(prev => {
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
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [expandedPlatforms.size]);

  const expandedGroup = expandedAnchor ? groups.find(g => g.label === expandedAnchor.label) : null;

  return (
    <>
      {visibleGroups.map(g => {
        const hasMultiple = g.posts.length > 1;
        const isExpanded = expandedPlatforms.has(g.label);
        return (
          <div key={g.label} className="relative flex flex-col gap-0.5">
            <div
              onClick={e => { e.stopPropagation(); hasMultiple ? togglePlatform(g.label, e) : onPostClick(g.posts[0].id); }}
              className="flex items-center gap-1 px-1.5 rounded-[4px] w-full overflow-hidden shrink-0 cursor-pointer hover:brightness-110 transition-all"
              style={{ background: g.color, height: 18 }}
            >
              <span className="shrink-0 rounded-full" style={{ width: 5, height: 5, background: g.dot }} />
              <span className="truncate flex-1" style={{ fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: 500, color: "#F0EEF8" }}>
                {g.label}
              </span>
              {hasMultiple && (
                <>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 9, fontWeight: 700, color: "#F0EEF8", opacity: 0.8 }}>
                    {g.posts.length}
                  </span>
                  {isExpanded
                    ? <ChevronDown size={10} color="#F0EEF8" style={{ flexShrink: 0 }} />
                    : <ChevronRight size={10} color="#F0EEF8" style={{ flexShrink: 0 }} />}
                </>
              )}
            </div>
          </div>
        );
      })}
      {hasMoreThanTwoPlatforms && hiddenGroups.length > 0 && (
        <button
          onClick={e => { e.stopPropagation(); setAnchor(e.currentTarget.getBoundingClientRect()); }}
          className="text-left hover:text-[#B78FFF] pt-0.5 transition-colors flex items-center gap-0.5"
          style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "#8a88a0" }}
        >
          {hiddenGroups.length} more <ChevronRight size={12} className="pt-px" />
        </button>
      )}
      {anchor && (
        <CalendarDayTooltip posts={hiddenPosts} anchor={anchor} onClose={() => setAnchor(null)} onPostClick={onPostClick} />
      )}
      {expandedAnchor && expandedGroup && createPortal(
        <div
          className="fixed flex flex-col gap-0.5 rounded-lg p-1.5 overflow-y-auto"
          style={{
            top: expandedAnchor.rect.bottom + 2,
            left: expandedAnchor.rect.left,
            width: expandedAnchor.rect.width,
            maxHeight: 155,
            background: "#1E1E2E",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
            zIndex: 100
          }}
        >
          {expandedGroup.posts.map((post) => (
            <div
              key={post.id}
              onClick={e => { e.stopPropagation(); onPostClick(post.id); }}
              className="flex items-center gap-1 px-1.5 rounded-[4px] cursor-pointer hover:brightness-125 transition-all"
              style={{ background: "rgba(255,255,255,0.05)", height: 16 }}
            >
              <span className="rounded-full shrink-0" style={{ width: 3, height: 3, background: expandedGroup.dot }} />
              <span className="truncate" style={{ fontFamily: "var(--font-sans)", fontSize: 9, fontWeight: 500, color: "#B8B6C8" }}>
                {post.title.startsWith(`${expandedGroup.label} — `)
                  ? post.title.slice(expandedGroup.label.length + 3)
                  : post.title || "No content"}
              </span>
            </div>
          ))}
        </div>,
        document.body
      )}
    </>
  );
}


interface ScheduleCalendarProps {
  posts: ScheduledPost[];
  viewDate?: Date;
  onViewDateChange?: (date: Date) => void;
  initialDate?: Date;
  isLoading?: boolean;
}

export default function ScheduleCalendar({ posts, viewDate: viewDateProp, onViewDateChange, initialDate, isLoading }: ScheduleCalendarProps) {
  const [internalDate, setInternalDate] = useState(initialDate ?? new Date());
  const viewDate = viewDateProp ?? internalDate;
  const setViewDate = onViewDateChange ?? setInternalDate;
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const handlePostClick = (id: string) => {
    setSelectedPostId(id);
    setDialogOpen(true);
  };
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const weeks = buildCalendarWeeks(year, month);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = toDateStr(today.getFullYear(), today.getMonth(), today.getDate());
  const toPostView = (p: ScheduledPost): PostViewPost => ({
    id: p.id,
    platform: p.label,
    username: p.title,
    avatarLetter: p.title?.[0] ?? "?",
    avatarGradient: undefined,
    media: [],
    caption: p.title,
    hashtags: [],
    likes: 0,
    comments: 0,
    shares: 0,
    bookmarks: 0,
    stats: {
      totalReach: { value: "0", sub: "", up: true },
      avgEngagement: { value: "0%", sub: "", up: true },
    },
  });
  const selectedPost = selectedPostId ? toPostView(posts.find(p => p.id === selectedPostId)!) : DUMMY_POST_VIEW;

  const postsByDate = posts.reduce<Record<string, ScheduledPost[]>>((acc, p) => {
    (acc[p.date] ??= []).push(p);
    return acc;
  }, {});

  return (
    <div className="flex-1 rounded-xl overflow-hidden min-w-0"
      style={{ background: "#1E1E2E", border: "1px solid #FFFFFF0F" }}>

      {/* Month navigation */}
      <div className="flex items-center justify-between px-5 py-4 shrink-0">
        <button
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          className="flex items-center justify-center border border-[#FFFFFF0F] bg-[#252538] size-10 rounded-lg cursor-pointer hover:bg-white/5 transition-colors"
          style={{ color: "#F0EEF8" }}>
          <ChevronLeft size={18} />
        </button>
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15, color: "#F0EEF8" }}>
          {MONTH_NAMES[month]} {year}
        </span>
        <button
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          className="flex items-center justify-center border border-[#FFFFFF0F] bg-[#252538] size-10 rounded-lg cursor-pointer hover:bg-white/5 transition-colors"
          style={{ color: "#F0EEF8" }}>
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 shrink-0">
        {WEEKDAYS.map(d => (
          <div key={d} className="py-2 text-center"
            style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, color: "#5A5870" }}>
            {d}
          </div>
        ))}
      </div>

      <div className="px-3 py-2 flex flex-col gap-2">
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-2" style={{ minHeight: 90 }}>
            {week.map((cell, di) => {
              const dateStr = toDateStr(cell.year, cell.month, cell.day);
              const dayPosts = postsByDate[dateStr] ?? [];
              const isToday = dateStr === todayStr;

              return (
                <div key={di} className="flex flex-col gap-0.5 p-1.5 overflow-hidden rounded-lg cursor-pointer transition-all hover:brightness-90" style={{ background: cell.isCurrentMonth ? "#252538" : "#1A1A2A", border: "1px solid #00000000" }}>
                  <span
                    className="self-start flex items-center justify-center size-6 rounded-full text-[12px] font-medium mb-0.5"
                    style={{
                      fontFamily: "var(--font-sans)",
                      color: cell.isCurrentMonth ? "#F0EEF8" : "#5A5870",
                      background: "transparent",
                      flexShrink: 0,
                    }}>
                    {cell.day}
                  </span>
                  {isLoading ? (
                    cell.isCurrentMonth && (
                      <div className="h-3 rounded animate-pulse mt-0.5" style={{ background: "#353550" }} />
                    )
                  ) : (
                    <DayCellPosts posts={dayPosts} onPostClick={handlePostClick} />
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
        post={selectedPost}
      />

    </div>
  );
}
