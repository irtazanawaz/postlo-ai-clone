"use client";

import { useEffect, useState } from "react";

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
  color = "var(--color-primary)",
  height = 6,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setWidth(pct));
    return () => cancelAnimationFrame(raf);
  }, [pct]);

  return (
    <div
      className="rounded-full overflow-hidden w-full"
      style={{ height, background: "var(--color-border)" }}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: `${width}%`,
          background: gradient ?? color,
          transition: "width 0.9s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
    </div>
  );
}
