"use client";

import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import {
  DayPicker,
  useDayPicker,
  type MonthCaptionProps,
} from "react-day-picker";
import "react-day-picker/style.css";
import {
  PortalPopover,
  stopPropagation,
  useAnchoredPopover,
} from "@/components/ui/AnchoredPopover";

interface DateBadgePickerProps {
  value: string;
  onChange: (value: string) => void;
}

function formatScheduledDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function toDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function fromDateInputValue(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function CalendarCaption({ calendarMonth }: MonthCaptionProps) {
  const { nextMonth, previousMonth, goToMonth } = useDayPicker();
  const label = calendarMonth.date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex items-center justify-between mb-4 px-1 pt-1">
      <button
        type="button"
        onClick={() => previousMonth && goToMonth(previousMonth)}
        disabled={!previousMonth}
        className="flex items-center justify-center size-8 rounded-full transition-colors cursor-pointer hover:bg-(--hover-subtle) disabled:opacity-30 disabled:cursor-not-allowed"
        style={{ color: "var(--color-muted3)" }}
      >
        <ChevronLeft size={18} />
      </button>
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 700,
          fontSize: 14,
          color: "var(--color-off-white)",
        }}
      >
        {label}
      </span>
      <button
        type="button"
        onClick={() => nextMonth && goToMonth(nextMonth)}
        disabled={!nextMonth}
        className="flex items-center justify-center size-8 rounded-full transition-colors cursor-pointer hover:bg-(--hover-subtle) disabled:opacity-30 disabled:cursor-not-allowed"
        style={{ color: "var(--color-muted3)" }}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

export default function DateBadgePicker({
  value,
  onChange,
}: DateBadgePickerProps) {
  const {
    open,
    setOpen,
    mounted,
    buttonRect,
    buttonRef,
    popoverRef,
    toggleOpen,
  } = useAnchoredPopover();
  const selectedDate = fromDateInputValue(value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div className="relative shrink-0" onClick={stopPropagation}>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleOpen}
        className="px-2 py-1.5 sm:px-3 sm:py-2 rounded-[10px] text-[12px] font-medium cursor-pointer hover:brightness-110 transition-all flex items-center gap-1"
        style={{
          background: "var(--color-input-bg)",
          border: "1px solid var(--color-input-border)",
          color: "var(--color-text-soft)",
          fontFamily: "var(--font-sans)",
        }}
      >
        {formatScheduledDate(value)}
        <ChevronDown
          size={14}
          style={{
            color: "var(--color-muted3)",
            transition: "transform 0.15s",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>

      <PortalPopover
        open={open}
        mounted={mounted}
        buttonRect={buttonRect}
        popoverRef={popoverRef}
        width={300}
        estimatedHeight={340}
      >
        <div className="px-3 pt-3 pb-2 overflow-y-auto">
          <DayPicker
            mode="single"
            defaultMonth={selectedDate ?? today}
            selected={selectedDate}
            onSelect={(date) => {
              if (!date) return;
              onChange(toDateInputValue(date));
              setOpen(false);
            }}
            disabled={{ before: today }}
            components={{ MonthCaption: CalendarCaption }}
            classNames={{
              root: "themed-calendar-root",
              nav: "hidden",
              month_grid: "w-full",
              weekdays: "flex mb-2",
              weekday: "flex-1 text-center text-[11px] font-semibold py-1",
              week: "flex",
              day: "flex-1 flex items-center justify-center px-1 py-0.5",
              day_button:
                "size-[1.875rem] min-w-[1.875rem] min-h-[1.875rem] flex items-center justify-center rounded-full text-[13px] font-medium cursor-pointer transition-all duration-150 hover:bg-(--hover-subtle)",
              selected: "themed-rdp-selected",
              today: "themed-rdp-today",
              disabled: "themed-rdp-disabled",
              outside: "opacity-25",
            }}
            styles={{
              root: { fontFamily: "var(--font-sans)", color: "var(--color-off-white)" },
              weekday: { color: "var(--color-muted3)" },
              day_button: { minHeight: "1.875rem", minWidth: "1.875rem" },
            }}
          />
          <style>{`
            .themed-calendar-root .rdp-month { width: 100%; }
            .themed-rdp-selected button {
              background: var(--color-primary) !important;
              color: var(--color-on-primary) !important;
              box-shadow: 0 2px 16px color-mix(in srgb,var(--color-primary) 45%,transparent);
            }
            .themed-rdp-today button {
              outline: 2px solid var(--color-primary);
              outline-offset: 2px;
              font-weight: 700;
            }
            .themed-rdp-disabled button {
              opacity: 0.2;
              cursor: not-allowed;
              pointer-events: none;
            }
          `}</style>
        </div>
      </PortalPopover>
    </div>
  );
}
