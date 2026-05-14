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
        className="flex items-center gap-1.5 px-3 py-2 rounded-[10px] cursor-pointer transition-colors hover:brightness-110"
        style={{
          background: "#2A2840",
          border: "1px solid rgba(255,255,255,0.1)",
          fontFamily: "var(--font-sans)",
          fontSize: 12,
          fontWeight: 600,
          color: "#C8C6D8",
        }}
      >
        {mode === "now" ? "Post Now" : "Schedule"}
        <ChevronDown
          size={14}
          style={{
            transition: "transform 0.15s",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            color: "#8A88A0",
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
        {(["now", "schedule"] as const).map((nextMode) => (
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
            className="w-full text-left px-3 py-2 cursor-pointer hover:bg-white/5 transition-colors"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              fontWeight: 600,
              color: nextMode === mode ? "#B78FFF" : "#8A88A0",
            }}
          >
            {nextMode === "now" ? "Post Now" : "Schedule"}
          </button>
        ))}
      </PortalPopover>
    </div>
  );
}
