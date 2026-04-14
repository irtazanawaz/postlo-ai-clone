"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from "lucide-react";
import { DayPicker, useDayPicker, type MonthCaptionProps } from "react-day-picker";
import "react-day-picker/style.css";

function CustomCaption({ calendarMonth }: MonthCaptionProps) {
  const { nextMonth, previousMonth, goToMonth } = useDayPicker();
  const label = calendarMonth.date.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="flex items-center justify-between mb-4 px-1" style={{ paddingTop: '6px' }}>
      <button
        onClick={() => previousMonth && goToMonth(previousMonth)}
        disabled={!previousMonth}
        className="flex items-center justify-center size-8 transition-colors cursor-pointer hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
        style={{ color: "#8A88A0" }}>
        <ChevronLeft size={20} />
      </button>
      <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: "#f0eef8" }}>
        {label}
      </span>
      <button
        onClick={() => nextMonth && goToMonth(nextMonth)}
        disabled={!nextMonth}
        className="flex items-center justify-center size-8 rounded-full transition-colors cursor-pointer hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
        style={{ color: "#8A88A0" }}>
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
    <div className="rounded-xl" style={{ background: "#252538", border: "1px solid rgba(255,255,255,0.07)" }}>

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
          day: "flex-1 flex items-center justify-center py-0.5",
          day_button: "size-9 min-w-9 min-h-9 flex items-center justify-center rounded-full text-[13px] font-medium cursor-pointer transition-all duration-150 hover:bg-white/8",
          selected: "rdp-selected",
          today: "rdp-today",
          disabled: "rdp-disabled",
          outside: "opacity-25",
        }}
        styles={{
          root: { fontFamily: "var(--font-sans)", color: "#f0eef8" },
          caption_label: { color: "#f0eef8" },
          weekday: { color: "#8A88A0" },
          day_button: { minHeight: "2.25rem", minWidth: "2.25rem" },
        }}
      />
      <style>{`
        .rdp-month { width: 85vw !important; max-width: 100% !important; }
        .rdp-selected button { background: #7B2FFF !important; color: #fff !important; box-shadow: 0 2px 16px rgba(123,47,255,0.45); width: 2.25rem !important; height: 2.25rem !important; min-width: 2.25rem !important; min-height: 2.25rem !important; border-radius: 9999px !important; padding: 0 !important; }
        .rdp-today button { outline: 2px solid #7B2FFF; outline-offset: 2px; font-weight: 700; width: 2.25rem !important; height: 2.25rem !important; min-width: 2.25rem !important; min-height: 2.25rem !important; border-radius: 9999px !important; padding: 0 !important; }
        .rdp-disabled button { opacity: 0.2; cursor: not-allowed; pointer-events: none; }
      `}</style>


      {(() => {
        const [hStr, mStr] = selectedTime.split(":");
        const h24 = Number(hStr);
        const m = Number(mStr);
        const isPM = h24 >= 12;
        const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
        const period = isPM ? "PM" : "AM";

        const setTime = (newH12: number, newM: number, newPeriod: string) => {
          const newH24 = newPeriod === "AM" ? (newH12 === 12 ? 0 : newH12) : (newH12 === 12 ? 12 : newH12 + 12);
          handleTimeChange(`${String(newH24).padStart(2, "0")}:${String(newM).padStart(2, "0")}`);
        };

        const spin = "flex items-center justify-center size-7 rounded-lg cursor-pointer transition-colors hover:bg-white/8";

        return (
          <div className="px-4 py-3 flex items-center gap-3">

            <div className="flex items-center gap-1 rounded-lg px-3 py-2 flex-1"
              style={{ background: "#252538   ", border: "1px solid rgba(255,255,255,0.08)" }}>

              <button className={spin} style={{ color: "#6B6880" }}
                onClick={() => setTime(h12 === 1 ? 12 : h12 - 1, m, period)}>
                <ChevronLeft size={18} />
              </button>
              <span className="flex-1 text-center"
                style={{ fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 700, color: "#f0eef8", letterSpacing: 1 }}>
                {String(h12).padStart(2, "0")}
              </span>
              <button className={spin} style={{ color: "#6B6880" }}
                onClick={() => setTime(h12 === 12 ? 1 : h12 + 1, m, period)}>
                <ChevronRight size={18} />
              </button>

              <span style={{ fontFamily: "var(--font-sans)", fontSize: 18, fontWeight: 800, color: "#4A4860", margin: "0 2px" }}>:</span>

              <button className={spin} style={{ color: "#6B6880" }}
                onClick={() => setTime(h12, m === 0 ? 59 : m - 1, period)}>
                <ChevronLeft size={18} />
              </button>
              <span className="flex-1 text-center"
                style={{ fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 700, color: "#f0eef8", letterSpacing: 1 }}>
                {String(m).padStart(2, "0")}
              </span>
              <button className={spin} style={{ color: "#6B6880" }}
                onClick={() => setTime(h12, m === 59 ? 0 : m + 1, period)}>
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="flex rounded-lg overflow-hidden shrink-0"
              style={{ border: "1px solid rgba(255,255,255,0.08)", background: "#252538" }}>
              {(["AM", "PM"] as const).map(p => (
                <button key={p} onClick={() => setTime(h12, m, p)}
                  className="px-4 py-3 text-[12px] font-bold cursor-pointer transition-all"
                  style={{
                    fontFamily: "var(--font-sans)",
                    background: period === p ? "rgba(123,47,255,0.3)" : "transparent",
                    borderRight: p === "AM" ? "1px solid rgba(255,255,255,0.08)" : "none",
                    color: "#B78FFF",
                  }}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        );
      })()}

      {selectedDate && (
        <div className="px-4" style={{ paddingBottom: '8px' }}>
          <div className="rounded-[10px] px-3 py-2.5 flex items-center gap-2"
            style={{ background: "linear-gradient(92.46deg,rgba(0,212,200,0.08) 0%,rgba(123,47,255,0.1) 100%)", border: "1px solid rgba(123,47,255,0.2)" }}>
            <span style={{ fontSize: 13 }}>📅</span>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 500, color: "#B78FFF" }}>
              {selectedDate.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
              <span style={{ color: "#4A4860" }}> · </span>
              <span style={{ color: "#00D4C8" }}>{(() => { const h24 = Number(selectedTime.split(":")[0]); const h12 = h24 % 12 === 0 ? 12 : h24 % 12; return `${String(h12).padStart(2,"0")}:${selectedTime.split(":")[1]} ${h24 >= 12 ? "PM" : "AM"}`; })()}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
