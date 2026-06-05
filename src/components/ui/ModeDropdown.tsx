"use client";

import { ChevronDown } from "lucide-react";
import {
  PortalPopover,
  stopPropagation,
  useAnchoredPopover,
} from "@/components/ui/AnchoredPopover";
import type { ScheduleMode } from "@/types/publish";

interface ModeDropdownProps {
  mode: ScheduleMode;
  onChange: (mode: ScheduleMode) => void;
}

export default function ModeDropdown({ mode, onChange }: ModeDropdownProps) {
  const {
    open,
    setOpen,
    mounted,
    buttonRect,
    buttonRef,
    popoverRef,
    toggleOpen,
  } = useAnchoredPopover();

  return (
    <div className="relative shrink-0" onClick={stopPropagation}>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleOpen}
        className="flex items-center gap-1 px-2 py-1.5 sm:gap-1.5 sm:px-3 sm:py-2 rounded-[10px] cursor-pointer transition-colors hover:brightness-110"
        style={{
          background: "var(--color-input-bg)",
          border: "1px solid var(--color-border2)",
          fontFamily: "var(--font-sans)",
          fontSize: 12,
          fontWeight: 600,
          color: "var(--color-text-soft)",
        }}
      >
        {mode === "now" ? "Post Now" : mode === "schedule" ? "Schedule" : "Draft"}
        <ChevronDown
          size={14}
          style={{
            transition: "transform 0.15s",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            color: "var(--color-muted3)",
          }}
        />
      </button>

      <PortalPopover
        open={open}
        mounted={mounted}
        buttonRect={buttonRect}
        popoverRef={popoverRef}
        width={120}
        estimatedHeight={100}
      >
        {(["now", "schedule", "draft"] as const).map((nextMode) => (
          <button
            key={nextMode}
            type="button"
            onMouseDown={(event) => {
              event.preventDefault();
              event.stopPropagation();
            }}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onChange(nextMode);
              setOpen(false);
            }}
            className="w-full text-left px-3 py-2 cursor-pointer transition-colors hover:bg-(--hover-subtle)"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              fontWeight: 600,
              color: nextMode === mode ? "var(--color-primary-soft)" : "var(--color-muted3)",
            }}
          >
            {nextMode === "now" ? "Post Now" : nextMode === "schedule" ? "Schedule" : "Draft"}
          </button>
        ))}
      </PortalPopover>
    </div>
  );
}
