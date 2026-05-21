"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div style={{ width: 34, height: 34 }} />;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Toggle theme"
      className="flex items-center justify-center shrink-0 cursor-pointer transition-all"
      style={{
        width: 34,
        height: 34,
        borderRadius: 9,
        background: hovered
          ? "color-mix(in srgb,var(--color-purple) 8%,transparent)"
          : "var(--color-surface-800)",
        border: `1px solid ${hovered ? "color-mix(in srgb,var(--color-purple) 20%,transparent)" : "var(--color-border)"}`,
      }}
    >
      {isDark
        ? <Sun className="size-4" style={{ color: hovered ? "var(--color-purple-soft)" : "var(--color-muted2)", transition: "color 0.15s ease" }} />
        : <Moon className="size-4" style={{ color: hovered ? "var(--color-purple-soft)" : "var(--color-muted2)", transition: "color 0.15s ease" }} />
      }
    </button>
  );
}
