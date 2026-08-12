"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AlertTriangle, ChevronDown, Lock } from "lucide-react";
import { ACCOUNT_POPOVER_ATTR } from "@/components/ui/AnchoredPopover";
import DateBadgePicker from "@/components/ui/DateBadgePicker";
import ModeDropdown from "@/components/ui/ModeDropdown";
import TimeBadgePicker from "@/components/ui/TimeBadgePicker";
import {
  toAccountScheduleDraft,
  type AccountScheduleDraft,
} from "@/types/publish";

export interface AccountDropdownItem {
  id: string;
  username: string;
  avatarUrl?: string;
}

export interface AccountDropdownProps {
  icon: React.ElementType;
  displayName: string;
  isActive: boolean;
  items: AccountDropdownItem[];
  selectedIds: Set<string>;
  lockedIds?: Set<string>;
  disabledReason?: string;
  onToggleItem: (id: string) => void;
  schedules?: Record<string, AccountScheduleDraft>;
  onScheduleChange?: (
    accountId: string,
    patch: Partial<AccountScheduleDraft>,
  ) => void;
}

const DEFAULT_SCHEDULE_DRAFT = toAccountScheduleDraft();

function ItemAvatar({ item }: { item: AccountDropdownItem }) {
  if (item.avatarUrl && !item.avatarUrl.includes("no-picture")) {
    return (
      <Image
        src={item.avatarUrl}
        alt={item.username}
        width={28}
        height={28}
        className="w-7 h-7 rounded-full object-cover shrink-0"
      />
    );
  }

  return (
    <div
      className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-on-primary text-[11px] font-bold"
      style={{ background: "linear-gradient(135deg,var(--color-primary),#FF6B4A)" }}
    >
      {item.username[0]?.toUpperCase() ?? "?"}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
      <path
        d="M1 5L4.5 8L11 1"
        stroke="var(--color-on-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccountItem({
  item,
  checked,
  locked,
  onToggle,
  schedule,
  onScheduleChange,
}: {
  item: AccountDropdownItem;
  checked: boolean;
  locked: boolean;
  onToggle: () => void;
  schedule: AccountScheduleDraft;
  onScheduleChange: (patch: Partial<AccountScheduleDraft>) => void;
}) {
  const isScheduled = schedule.mode === "schedule";
  const isDraft = schedule.mode === "draft";

  if (locked) {
    return (
      <div
        className="flex items-center gap-2.5 px-3 py-2.5 opacity-50"
        style={{ borderBottom: "1px solid var(--color-border)" }}
      >
        <div
          className="w-5.5 h-5.5 rounded-sm shrink-0 flex items-center justify-center border-2"
          style={{ borderColor: "var(--color-checkbox-border)" }}
        >
          <Lock size={11} className="text-muted3" />
        </div>
        <ItemAvatar item={item} />
        <span
          className="flex-1 min-w-0 truncate text-[12px] text-text-soft font-sans font-medium"
        >
          @{item.username}
        </span>
        <span
          className="shrink-0 px-2 py-1 rounded-full text-[10px] font-semibold"
          style={{ background: "rgba(255,255,255,0.05)", color: "var(--color-muted1)" }}
        >
          Already in group
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col gap-1.5 px-2 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5 sm:px-3 sm:py-2.5"
      style={{ borderBottom: "1px solid var(--color-border)" }}
    >
      {/* profile: stays on its own line on mobile, flattens into the row on desktop */}
      <div className="flex items-center gap-2 sm:gap-2.5 sm:contents">
        <div
          onClick={(event) => {
            event.stopPropagation();
            onToggle();
          }}
          className="w-5.5 h-5.5 rounded-sm shrink-0 flex items-center justify-center cursor-pointer transition-all border-2"
          style={{
            background: checked ? "var(--color-primary)" : "transparent",
            borderColor: checked ? "var(--color-primary)" : "var(--color-checkbox-border)",
          }}
        >
          {checked && <CheckIcon />}
        </div>

        <ItemAvatar item={item} />

        <span
          className="flex-1 min-w-0 truncate text-[12px] text-text-soft font-sans font-medium"
        >
          @{item.username}
        </span>
      </div>

      {/* controls: own line on mobile, flattens into the row on desktop */}
      <div className="flex items-center gap-2 flex-wrap sm:contents">
        <ModeDropdown
          mode={schedule.mode}
          onChange={(mode) => onScheduleChange({ mode })}
        />

        {isScheduled && (
          <DateBadgePicker
            value={schedule.date}
            onChange={(value) => onScheduleChange({ date: value })}
          />
        )}

        {isScheduled && (
          <TimeBadgePicker
            value={schedule.time}
            onChange={(value) => onScheduleChange({ time: value })}
          />
        )}

        {isDraft && (
          <span
            className="shrink-0 px-2 py-1 rounded-full text-[10px] font-semibold"
            style={{
              background: "rgba(245,158,11,0.12)",
              color: "#F59E0B",
            }}
          >
            Save as Draft
          </span>
        )}

        {!isScheduled && !isDraft && (
          <span
            className="shrink-0 px-2 py-1 rounded-full text-[10px] font-semibold"
            style={{
              background: "#22D46B1A",
              color: "#22D46B",
            }}
          >
            Post Immediately
          </span>
        )}
      </div>
    </div>
  );
}

export default function AccountDropdown({
  icon: Icon,
  displayName,
  isActive,
  items,
  selectedIds,
  lockedIds,
  disabledReason,
  onToggleItem,
  schedules = {},
  onScheduleChange,
}: AccountDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = open || isActive;

  useEffect(() => {
    if (!open) return;

    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const clickedInsidePopover = target?.closest?.(
        `[${ACCOUNT_POPOVER_ATTR}="true"]`,
      );

      if (clickedInsidePopover) return;

      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative w-full font-sans group"
    >
      <button
        type="button"
        onClick={() => { if (!disabledReason) setOpen((v) => !v); }}
        className={`flex items-center gap-2 w-full px-4 py-3 transition-colors rounded-t-[10px] ${disabledReason ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
        style={{
          background: active ? "var(--color-accent-surface)" : "var(--color-input-bg)",
          border: active ? "1.5px solid color-mix(in srgb,var(--color-primary) 30%,transparent)" : "1.5px solid var(--color-input-border)",
          borderBottom: open
            ? `1.5px solid var(--color-border)`
            : active
              ? "1.5px solid color-mix(in srgb,var(--color-primary) 30%,transparent)"
              : "1.5px solid var(--color-input-border)",
          borderRadius: open ? "10px 10px 0 0" : "10px",
        }}
      >
        <Icon
          size={20}
          className={`shrink-0 ${active ? "text-primary-soft" : "text-off-white"}`}
          color={active ? "var(--color-primary-soft)" : "var(--color-off-white)"}
        />
        <span
          className={`flex-1 text-left truncate text-[13px] ${active ? "text-(--color-off-white)" : "text-(--color-muted2)"}`}
        >
          @ {displayName}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-(--color-muted2) transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"}`}
        />
      </button>

      {disabledReason && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max max-w-56 opacity-0 scale-95 origin-bottom group-hover:opacity-100 group-hover:scale-100 pointer-events-none transition-all duration-200 z-50">
          <div
            className="relative flex items-center gap-2 p-2 rounded-lg text-[11px] leading-snug font-sans font-medium text-[#F59E0B]"
            style={{
              background: "var(--color-surface-800)",
              border: "1px solid rgba(245,158,11,0.35)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
            }}
          >
            <AlertTriangle size={16} className="shrink-0 mt-px" />
            <span>{disabledReason}</span>
            <div
              className="absolute -bottom-1.25 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45"
              style={{
                background: "var(--color-surface-800)",
                borderRight: "1px solid rgba(245,158,11,0.35)",
                borderBottom: "1px solid rgba(245,158,11,0.35)",
              }}
            />
          </div>
        </div>
      )}

      {open && !disabledReason && items.length > 0 && (
        <div
          className="absolute left-0 right-0 z-50 rounded-b-[10px] overflow-hidden"
          style={{
            top: "100%",
            marginTop: -1.5,
            background: "var(--color-accent-surface)",
            border: "1.5px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
            borderTop: "none",
            boxShadow: "var(--shadow-popover)",
          }}
        >
          {items.map((item) => (
            <AccountItem
              key={item.id}
              item={item}
              checked={selectedIds.has(item.id)}
              locked={lockedIds?.has(item.id) ?? false}
              onToggle={() => onToggleItem(item.id)}
              schedule={schedules[item.id] ?? DEFAULT_SCHEDULE_DRAFT}
              onScheduleChange={(patch) => onScheduleChange?.(item.id, patch)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
