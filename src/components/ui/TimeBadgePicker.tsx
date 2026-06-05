"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import {
  PortalPopover,
  stopPropagation,
  useAnchoredPopover,
} from "@/components/ui/AnchoredPopover";

interface TimeBadgePickerProps {
  value: string;
  onChange: (value: string) => void;
}

function formatScheduledTime(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"}`;
}

function build24HourTime(hour12: number, minute: number, period: "AM" | "PM") {
  const hours24 =
    period === "AM"
      ? hour12 === 12
        ? 0
        : hour12
      : hour12 === 12
        ? 12
        : hour12 + 12;
  return `${String(hours24).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export default function TimeBadgePicker({
  value,
  onChange,
}: TimeBadgePickerProps) {
  const { open, mounted, buttonRect, buttonRef, popoverRef, toggleOpen } =
    useAnchoredPopover();
  const [hourInput, setHourInput] = useState("12");
  const [minuteInput, setMinuteInput] = useState("00");
  const [period, setPeriod] = useState<"AM" | "PM">("PM");
  const [hourError, setHourError] = useState("");
  const [minuteError, setMinuteError] = useState("");

  useEffect(() => {
    if (open) return;
    const [hourString, minuteString] = value.split(":");
    const hour24 = Number(hourString);
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    setHourInput(String(hour12).padStart(2, "0"));
    setMinuteInput(minuteString);
    setPeriod(hour24 >= 12 ? "PM" : "AM");
    setHourError("");
    setMinuteError("");
  }, [value, open]);

  const commitTime = (
    nextHour12: number,
    nextMinute: number,
    nextPeriod: "AM" | "PM",
  ) => {
    onChange(build24HourTime(nextHour12, nextMinute, nextPeriod));
  };

  const parsedHour = Number(hourInput) || 12;
  const parsedMinute = Number(minuteInput) || 0;

  const handleHourBlur = () => {
    setHourError("");
    const normalizedHour = Math.min(12, Math.max(1, Number(hourInput) || 12));
    setHourInput(String(normalizedHour).padStart(2, "0"));
    commitTime(normalizedHour, parsedMinute, period);
  };

  const handleMinuteBlur = () => {
    setMinuteError("");
    const normalizedMinute = Math.min(
      59,
      Math.max(0, Number(minuteInput) || 0),
    );
    setMinuteInput(String(normalizedMinute).padStart(2, "0"));
    commitTime(parsedHour, normalizedMinute, period);
  };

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
        {formatScheduledTime(value)}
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
        width={260}
        estimatedHeight={220}
      >
        <div className="p-4 flex flex-col gap-3">
          <div
            className="flex items-center gap-1 rounded-[12px] px-3 py-3"
            style={{
              background: "var(--color-dark4)",
              border: `1px solid ${hourError || minuteError ? "#EF4444" : "var(--color-input-border)"}`,
            }}
          >
            <button
              type="button"
              className="flex items-center justify-center size-7 rounded-lg cursor-pointer transition-colors hover:bg-(--hover-subtle)"
              style={{ color: "var(--color-muted)" }}
              onClick={() => {
                const next = parsedHour === 1 ? 12 : parsedHour - 1;
                setHourInput(String(next).padStart(2, "0"));
                commitTime(next, parsedMinute, period);
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <input
              type="text"
              inputMode="numeric"
              value={hourInput}
              onChange={(event) => {
                const cleaned = event.target.value.replace(/\D/g, "");
                if (cleaned.length > 2) return;
                setHourInput(cleaned);
                if (!cleaned) {
                  setHourError("");
                  return;
                }
                const nextHour = Number(cleaned);
                setHourError(
                  nextHour < 1 || nextHour > 12 ? "Hour must be 1-12" : "",
                );
                if (nextHour >= 1 && nextHour <= 12)
                  commitTime(nextHour, parsedMinute, period);
              }}
              onFocus={(event) => event.target.select()}
              onBlur={handleHourBlur}
              className="w-8 text-center bg-transparent outline-none"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 14,
                fontWeight: 700,
                color: "var(--color-off-white)",
                letterSpacing: 1,
              }}
              maxLength={2}
            />
            <button
              type="button"
              className="flex items-center justify-center size-7 rounded-lg cursor-pointer transition-colors hover:bg-(--hover-subtle)"
              style={{ color: "var(--color-muted)" }}
              onClick={() => {
                const next = parsedHour === 12 ? 1 : parsedHour + 1;
                setHourInput(String(next).padStart(2, "0"));
                commitTime(next, parsedMinute, period);
              }}
            >
              <ChevronRight size={18} />
            </button>

            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 18,
                fontWeight: 800,
                color: "var(--color-placeholder)",
                margin: "0 2px",
              }}
            >
              :
            </span>

            <button
              type="button"
              className="flex items-center justify-center size-7 rounded-lg cursor-pointer transition-colors hover:bg-(--hover-subtle)"
              style={{ color: "var(--color-muted)" }}
              onClick={() => {
                const next = parsedMinute === 0 ? 59 : parsedMinute - 1;
                setMinuteInput(String(next).padStart(2, "0"));
                commitTime(parsedHour, next, period);
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <input
              type="text"
              inputMode="numeric"
              value={minuteInput}
              onChange={(event) => {
                const cleaned = event.target.value.replace(/\D/g, "");
                if (cleaned.length > 2) return;
                setMinuteInput(cleaned);
                if (!cleaned) {
                  setMinuteError("");
                  return;
                }
                const nextMinute = Number(cleaned);
                setMinuteError(nextMinute > 59 ? "Minute must be 0-59" : "");
                if (nextMinute <= 59)
                  commitTime(parsedHour, nextMinute, period);
              }}
              onFocus={(event) => event.target.select()}
              onBlur={handleMinuteBlur}
              className="w-8 text-center bg-transparent outline-none"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 14,
                fontWeight: 700,
                color: "var(--color-off-white)",
                letterSpacing: 1,
              }}
              maxLength={2}
            />
            <button
              type="button"
              className="flex items-center justify-center size-7 rounded-lg cursor-pointer transition-colors hover:bg-(--hover-subtle)"
              style={{ color: "var(--color-muted)" }}
              onClick={() => {
                const next = parsedMinute === 59 ? 0 : parsedMinute + 1;
                setMinuteInput(String(next).padStart(2, "0"));
                commitTime(parsedHour, next, period);
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div
            className="flex rounded-[10px] overflow-hidden"
            style={{
              border: "1px solid var(--color-input-border)",
              background: "var(--color-dark4)",
            }}
          >
            {(["AM", "PM"] as const).map((nextPeriod) => (
              <button
                key={nextPeriod}
                type="button"
                onClick={() => {
                  setPeriod(nextPeriod);
                  commitTime(parsedHour, parsedMinute, nextPeriod);
                }}
                className="flex-1 px-4 py-3 text-[12px] font-bold cursor-pointer transition-all"
                style={{
                  fontFamily: "var(--font-sans)",
                  background:
                    period === nextPeriod
                      ? "rgba(123,47,255,0.25)"
                      : "transparent",
                  borderRight:
                    nextPeriod === "AM"
                      ? "1px solid var(--color-input-border)"
                      : "none",
                  color: period === nextPeriod ? "var(--color-primary)" : "var(--color-muted2)",
                }}
              >
                {nextPeriod}
              </button>
            ))}
          </div>

          {(hourError || minuteError) && (
            <p
              className="text-[11px]"
              style={{ color: "#EF4444", fontFamily: "var(--font-sans)" }}
            >
              {hourError || minuteError}
            </p>
          )}
        </div>
      </PortalPopover>
    </div>
  );
}
