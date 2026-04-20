"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";


export type PostType = "scheduled" | "published" | "error" | "ai-draft" | "draft" | "ai-video";

export interface ScheduledPost {
  id: string;
  date: string; // "YYYY-MM-DD"
  label: string;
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


function PlatformCountChip({ label, count, color, dot }: { label: string; count: number; color: string; dot: string }) {
  return (
    <div className="flex items-center gap-1 px-1.5 rounded-[4px] w-full overflow-hidden shrink-0"
      style={{ background: color, height: 18 }}>
      <span className="shrink-0 rounded-full" style={{ width: 5, height: 5, background: dot }} />
      <div className="truncate flex items-center gap-1 w-full"
        style={{ fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: 500, color: "#F0EEF8" }}>
        {label} <span>{count > 1 ? `+${count}` : ""}</span>
      </div>
    </div>
  );
}

function groupByPlatform(posts: ScheduledPost[]) {
  const map = new Map<string, { label: string; count: number; color: string; dot: string }>();
  for (const p of posts) {
    const existing = map.get(p.label);
    if (existing) existing.count++;
    else map.set(p.label, { label: p.label, count: 1, color: p.color, dot: p.dot });
  }
  return [...map.values()];
}

function DayCellPosts({ posts }: { posts: ScheduledPost[] }) {
  const groups = groupByPlatform(posts);
  return (
    <>
      {groups.slice(0, 2).map(g => <PlatformCountChip key={g.label} {...g} />)}
      {groups.length > 2 && (
        <span style={{ fontFamily: "var(--font-sans)", fontSize: 9, color: "#6B6880" }}>
          +{groups.length - 2} more
        </span>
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
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const weeks = buildCalendarWeeks(year, month);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = toDateStr(today.getFullYear(), today.getMonth(), today.getDate());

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
                      color: isToday ? "#5A5870" : cell.isCurrentMonth ? "#F0EEF8" : "#5A5870",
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
                    <DayCellPosts posts={dayPosts} />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

    </div>
  );
}
