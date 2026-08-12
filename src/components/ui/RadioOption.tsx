"use client";

interface RadioOptionProps {
  label: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
}

export default function RadioOption({
  label,
  value,
  checked,
  onChange,
}: RadioOptionProps) {
  return (
    <label
      className="flex items-center gap-2 cursor-pointer select-none"
      onClick={() => onChange(value)}
    >
      <div
        className="size-4 rounded-full flex items-center justify-center shrink-0"
        style={{
          border: `2px solid ${checked ? "var(--color-primary)" : "var(--color-border2)"}`,
          background: checked ? "var(--color-primary)" : "transparent",
        }}
      >
        {checked && <div className="size-1.5 rounded-full bg-on-primary" />}
      </div>
      <span
        className="text-[13px] md:text-[15px]"
        style={{ fontFamily: "var(--font-sans)", color: "var(--color-text-soft)" }}
      >
        {label}
      </span>
    </label>
  );
}
