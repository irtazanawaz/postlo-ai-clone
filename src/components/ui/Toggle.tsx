"use client";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  width?: number;
  height?: number;
}

export default function Toggle({
  checked,
  onChange,
  label,
  width = 36,
  height = 20,
}: ToggleProps) {
  const thumbSize = height - 8;
  const thumbCheckedOffset = width - thumbSize - 4;

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className="relative shrink-0 transition-all cursor-pointer"
        style={{
          width,
          height,
          borderRadius: height / 2,
          background: checked ? "var(--color-primary)" : "var(--color-dark4)",
          boxShadow: `inset 0 0 0 1px ${checked ? "var(--color-primary)" : "var(--color-muted2)"}`,
        }}
        onClick={() => onChange(!checked)}
      >
        <div
          className="absolute top-1 transition-all"
          style={{
            width: thumbSize,
            height: thumbSize,
            borderRadius: "50%",
            background: checked ? "#FFFFFF" : "var(--color-muted2)",
            left: checked ? thumbCheckedOffset : 4,
            boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
          }}
        />
      </div>
      {label && (
        <span
          className="text-[13px] md:text-[15px]"
          style={{ fontFamily: "var(--font-sans)", color: "var(--color-text-soft)" }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
