"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  isActive?: boolean;
}

export default function Dropdown({
  options,
  value,
  onChange,
  placeholder,
  isActive = false,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative w-full">
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[11px] font-medium cursor-pointer transition-all"
        style={{
          background: isActive ? "color-mix(in srgb,var(--color-primary) 15%,transparent)" : "var(--color-dark4)",
          border: `1px solid ${open ? "var(--color-primary)" : isActive ? "color-mix(in srgb,var(--color-primary) 40%,transparent)" : "var(--color-border)"}`,
          color: isActive ? "var(--color-primary-soft)" : selected ? "var(--color-off-white)" : "var(--color-off-white)",
          fontFamily: "var(--font-sans)",
        }}
      >
        <span>{selected?.label ?? placeholder ?? "Select…"}</span>
        <ChevronDown
          size={14}
          style={{
            color: "var(--color-muted3)",
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.2s",
          }}
        />
      </button>

      {open && (
        <div
          className="absolute top-full mt-1 w-full rounded-xl overflow-hidden z-50"
          style={{
            background: "var(--color-input-bg)",
            border: "1px solid var(--color-border2)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.45)",
          }}
        >
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className="w-full whitespace-nowrap flex items-center justify-between p-2.5 text-[12px] cursor-pointer transition-colors hover:bg-(--hover-subtle)"
              style={{
                fontFamily: "var(--font-sans)",
                color: opt.value === value ? "var(--color-primary-soft)" : "var(--color-off-white)",
              }}
            >
              {opt.label}
              {opt.value === value && (
                <Check size={13} style={{ color: "var(--color-primary-soft)" }} />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
