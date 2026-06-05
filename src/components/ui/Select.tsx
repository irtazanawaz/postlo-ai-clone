"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
}

export default function Select({
  label,
  value,
  onChange,
  options,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 15,
            fontWeight: 400,
            lineHeight: "22px",
            color: "var(--color-muted3)",
          }}
        >
          {label}
        </span>
      )}

      <div ref={ref} className="relative w-full">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-2.5 outline-none cursor-pointer transition-all"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            color: "var(--color-off-white)",
            background: "var(--color-dark4)",
            border: `1px solid ${open ? "var(--color-primary)" : "var(--color-border2)"}`,
            borderRadius: open ? "6px 6px 0 0" : 6,
          }}
        >
          <span>{selected?.label ?? "Select…"}</span>
          <ChevronDown
            size={15}
            style={{
              color: "var(--color-muted3)",
              transition: "transform 0.2s ease",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </button>

        <div
          className="absolute left-0 right-0 z-50 overflow-hidden"
          style={{
            background: "var(--color-dark4)",
            borderLeft: `1px solid ${open ? "var(--color-primary)" : "transparent"}`,
            borderRight: `1px solid ${open ? "var(--color-primary)" : "transparent"}`,
            borderBottom: `1px solid ${open ? "var(--color-primary)" : "transparent"}`,
            borderTop: "none",
            borderRadius: "0 0 6px 6px",
            maxHeight: open ? `${options.length * 42}px` : 0,
            opacity: open ? 1 : 0,
            transition: "max-height 0.22s ease, opacity 0.18s ease",
            pointerEvents: open ? "auto" : "none",
          }}
        >
          {options.map((opt) => {
            const isActive = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 text-[14px] cursor-pointer transition-all"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: isActive ? "#fff" : "var(--color-text-soft)",
                  background: isActive
                    ? "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)"
                    : "transparent",
                }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    e.currentTarget.style.background = "color-mix(in srgb,var(--color-primary) 12%,transparent)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    e.currentTarget.style.background = "transparent";
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
