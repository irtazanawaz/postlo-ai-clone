"use client";

export interface ProgressBarProps {
  value: number;
  max?: number;
  gradient?: string;
  color?: string;
  height?: number;
}

export default function ProgressBar({
  value,
  max = 100,
  gradient,
  color = "#7B2FFF",
  height = 6,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      className="rounded-full overflow-hidden w-full"
      style={{ height, background: "rgba(255,255,255,0.06)" }}>
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, background: gradient ?? color }}
      />
    </div>
  );
}
