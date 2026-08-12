"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  DayPicker,
  useDayPicker,
  type MonthCaptionProps,
} from "react-day-picker";
import "react-day-picker/style.css";

function CustomCaption({ calendarMonth }: MonthCaptionProps) {
  const { nextMonth, previousMonth, goToMonth } = useDayPicker();
  const label = calendarMonth.date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div
      className="flex items-center justify-between mb-4 px-1"
      style={{ paddingTop: "6px" }}
    >
      <button
        onClick={() => previousMonth && goToMonth(previousMonth)}
        disabled={!previousMonth}
        className="flex items-center justify-center size-8 transition-colors cursor-pointer hover:bg-(--hover-subtle) disabled:opacity-30 disabled:cursor-not-allowed"
        style={{ color: "var(--color-muted3)" }}
      >
        <ChevronLeft size={20} />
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
        onClick={() => nextMonth && goToMonth(nextMonth)}
        disabled={!nextMonth}
        className="flex items-center justify-center size-8 rounded-full transition-colors cursor-pointer hover:bg-(--hover-subtle) disabled:opacity-30 disabled:cursor-not-allowed"
        style={{ color: "var(--color-muted3)" }}
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}

export interface DateTimePickerProps {
  /** Called whenever date or time changes */
  onChange?: (isoString: string) => void;
}

export default function DateTimePicker({ onChange }: DateTimePickerProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState("12:00");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const notify = (date: Date | undefined, time: string) => {
    if (!date || !onChange) return;
    const [h, m] = time.split(":");
    const dt = new Date(date);
    dt.setHours(Number(h), Number(m));
    onChange(dt.toISOString());
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    notify(date, selectedTime);
  };

  const handleTimeChange = (time: string) => {
    setSelectedTime(time);
    notify(selectedDate, time);
  };

  return (
    <div
      className="rounded-xl"
      style={{
        background: "var(--color-dark4)",
        border: "1px solid var(--color-border)",
      }}
    >
      <DayPicker
        mode="single"
        selected={selectedDate}
        onSelect={handleDateSelect}
        disabled={{ before: today }}
        components={{ MonthCaption: CustomCaption }}
        classNames={{
          root: "px-4 pt-5 pb-3 w-full",
          nav: "hidden",
          month_grid: "w-full",
          weekdays: "flex mb-2",
          weekday: "flex-1 text-center text-[11px] font-semibold py-1",
          week: "flex",
          day: "flex-1 flex items-center justify-center px-1 py-0.5",
          day_button:
            "size-[1.875rem] min-w-[1.875rem] min-h-[1.875rem] flex items-center justify-center rounded-full text-[13px] font-medium cursor-pointer transition-all duration-150 hover:bg-(--hover-subtle)",
          selected: "rdp-selected",
          today: "rdp-today",
          disabled: "rdp-disabled",
          outside: "opacity-25",
        }}
        styles={{
          root: { fontFamily: "var(--font-sans)", color: "var(--color-off-white)" },
          caption_label: { color: "var(--color-off-white)" },
          weekday: { color: "var(--color-muted3)" },
          day_button: { minHeight: "1.875rem", minWidth: "1.875rem" },
        }}
      />
      <style>{`
        .rdp-month { width: 85vw !important; max-width: 100% !important; }
        .rdp-selected button { background: var(--color-primary) !important; color: var(--color-on-primary) !important; box-shadow: 0 2px 16px color-mix(in srgb,var(--color-primary) 45%,transparent); width: 1.875rem !important; height: 1.875rem !important; min-width: 1.875rem !important; min-height: 1.875rem !important; border-radius: 9999px !important; padding: 0 !important; }
        .rdp-today button { outline: 2px solid var(--color-primary); outline-offset: 1px; font-weight: 700; width: 1.875rem !important; height: 1.875rem !important; min-width: 1.875rem !important; min-height: 1.875rem !important; border-radius: 9999px !important; padding: 0 !important; }
        .rdp-disabled button { opacity: 0.2; cursor: not-allowed; pointer-events: none; }
      `}</style>

      <TimePicker value={selectedTime} onChange={handleTimeChange} />

      {selectedDate && (
        <div className="px-4" style={{ paddingBottom: "8px" }}>
          <div
            className="rounded-[10px] px-3 py-2.5 flex items-center gap-2"
            style={{
              background:
                "linear-gradient(92.46deg,rgba(0,212,200,0.08) 0%,rgba(123,47,255,0.1) 100%)",
              border: "1px solid rgba(123,47,255,0.2)",
            }}
          >
            <span style={{ fontSize: 13 }}>📅</span>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 12,
                fontWeight: 500,
                color: "#B78FFF",
              }}
            >
              {selectedDate.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
              <span style={{ color: "var(--color-placeholder)" }}> · </span>
              <span style={{ color: "#00D4C8" }}>
                {(() => {
                  const h24 = Number(selectedTime.split(":")[0]);
                  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
                  return `${String(h12).padStart(2, "0")}:${selectedTime.split(":")[1]} ${h24 >= 12 ? "PM" : "AM"}`;
                })()}
              </span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

interface TimePickerProps {
  value: string; // "HH:mm" in 24h format
  onChange: (time: string) => void;
}

function TimePicker({ value, onChange }: TimePickerProps) {
  const [hStr, mStr] = value.split(":");
  const h24 = Number(hStr);
  const m = Number(mStr);
  const isPM = h24 >= 12;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const period = isPM ? "PM" : "AM";

  const [hourInput, setHourInput] = useState(String(h12).padStart(2, "0"));
  const [minuteInput, setMinuteInput] = useState(mStr);
  const [hourError, setHourError] = useState("");
  const [minuteError, setMinuteError] = useState("");

  // Sync inputs when value changes externally (from arrow buttons)
  useEffect(() => {
    const [hStr, mStr] = value.split(":");
    const h24 = Number(hStr);
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    setHourInput(String(h12).padStart(2, "0"));
    setMinuteInput(mStr);
    setHourError("");
    setMinuteError("");
  }, [value]);

  const updateTime = (newH12: number, newM: number, newPeriod: string) => {
    const newH24 =
      newPeriod === "AM"
        ? newH12 === 12
          ? 0
          : newH12
        : newH12 === 12
          ? 12
          : newH12 + 12;
    onChange(
      `${String(newH24).padStart(2, "0")}:${String(newM).padStart(2, "0")}`,
    );
  };

  const handleHourChange = (val: string) => {
    const cleaned = val.replace(/\D/g, "");
    if (cleaned === "") {
      setHourInput("");
      setHourError("");
      return;
    }
    if (cleaned.length <= 2) {
      setHourInput(cleaned);
      const num = parseInt(cleaned);
      setHourError(num < 1 || num > 12 ? "Hour must be 1–12" : "");
    }
  };

  const handleHourBlur = () => {
    setHourError("");

    if (hourInput === "") {
      setHourInput("12");
      updateTime(12, m, period);
      return;
    }

    let hour = parseInt(hourInput);

    // Clamp to valid range
    if (hour < 1) hour = 1;
    if (hour > 12) hour = 12;

    const formatted = String(hour).padStart(2, "0");
    setHourInput(formatted);
    updateTime(hour, m, period);
  };

  const handleMinuteChange = (val: string) => {
    const cleaned = val.replace(/\D/g, "");
    if (cleaned === "") {
      setMinuteInput("");
      setMinuteError("");
      return;
    }
    if (cleaned.length <= 2) {
      setMinuteInput(cleaned);
      const num = parseInt(cleaned);
      setMinuteError(num > 59 ? "Minute must be 0–59" : "");
    }
  };

  const handleMinuteBlur = () => {
    setMinuteError("");

    if (minuteInput === "") {
      setMinuteInput("00");
      updateTime(h12, 0, period);
      return;
    }

    let minute = parseInt(minuteInput);

    if (minute < 0) minute = 0;
    if (minute > 59) minute = 59;

    const formatted = String(minute).padStart(2, "0");
    setMinuteInput(formatted);
    updateTime(h12, minute, period);
  };

  const spin =
    "flex items-center justify-center size-7 rounded-lg cursor-pointer transition-colors hover:bg-(--hover-subtle)";

  return (
    <div className="px-4 py-3 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <div
          className="flex items-center gap-1 rounded-lg px-3 py-2 flex-1"
          style={{
            background: "var(--color-dark4)",
            border: `1px solid ${hourError || minuteError ? "#EF4444" : "var(--color-input-border)"}`,
          }}
        >
          <button
            className={spin}
            style={{ color: "var(--color-muted)" }}
            onClick={() => updateTime(h12 === 1 ? 12 : h12 - 1, m, period)}
          >
            <ChevronLeft size={18} />
          </button>
          <input
            type="text"
            inputMode="numeric"
            value={hourInput}
            onChange={(e) => handleHourChange(e.target.value)}
            onFocus={(e) => e.target.select()}
            onBlur={handleHourBlur}
            className="flex-1 text-center bg-transparent outline-none"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 14,
              fontWeight: 700,
              color: "var(--color-off-white)",
              letterSpacing: 1,
            }}
            maxLength={2}
            placeholder="12"
          />
          <button
            className={spin}
            style={{ color: "var(--color-muted)" }}
            onClick={() => updateTime(h12 === 12 ? 1 : h12 + 1, m, period)}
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
            className={spin}
            style={{ color: "var(--color-muted)" }}
            onClick={() => updateTime(h12, m === 0 ? 59 : m - 1, period)}
          >
            <ChevronLeft size={18} />
          </button>
          <input
            type="text"
            inputMode="numeric"
            value={minuteInput}
            onChange={(e) => handleMinuteChange(e.target.value)}
            onFocus={(e) => e.target.select()}
            onBlur={handleMinuteBlur}
            className="flex-1 text-center bg-transparent outline-none"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 14,
              fontWeight: 700,
              color: "var(--color-off-white)",
              letterSpacing: 1,
            }}
            maxLength={2}
            placeholder="00"
          />
          <button
            className={spin}
            style={{ color: "var(--color-muted)" }}
            onClick={() => updateTime(h12, m === 59 ? 0 : m + 1, period)}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div
          className="flex rounded-lg overflow-hidden shrink-0"
          style={{
            border: "1px solid var(--color-input-border)",
            background: "var(--color-dark4)",
          }}
        >
          {(["AM", "PM"] as const).map((p) => (
            <button
              key={p}
              onClick={() => updateTime(h12, m, p)}
              className="px-4 py-3 text-[12px] font-bold cursor-pointer transition-all"
              style={{
                fontFamily: "var(--font-sans)",
                background:
                  period === p ? "rgba(123,47,255,0.3)" : "transparent",
                borderRight:
                  p === "AM" ? "1px solid var(--color-input-border)" : "none",
                color: "#B78FFF",
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {(hourError || minuteError) && (
        <div className="px-4 pb-2">
          <p
            className="text-[11px]"
            style={{ color: "#EF4444", fontFamily: "var(--font-sans)" }}
          >
            {hourError || minuteError}
          </p>
        </div>
      )}
    </div>
  );
}
