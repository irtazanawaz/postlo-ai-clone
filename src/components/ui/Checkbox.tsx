"use client";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export default function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <div
      className="flex items-center gap-3 cursor-pointer select-none"
      onClick={() => onChange(!checked)}
    >
      <div
        className="flex items-center justify-center shrink-0 transition-all"
        style={{
          width: 18,
          height: 18,
          borderRadius: 4,
          background: checked ? "var(--color-primary)" : "transparent",
          border: `2px solid ${checked ? "var(--color-primary)" : "var(--color-border2)"}`,
        }}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4L3.5 6.5L9 1"
              stroke="var(--color-on-primary)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      {label && (
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            color: "var(--color-text-soft)",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
