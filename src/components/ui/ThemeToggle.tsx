"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div style={{ width: 66, height: 34 }} />;

  const isDark = resolvedTheme === "dark";

  return (
    <div
      className="icon-btn relative shrink-0"
      style={{
        width: 66,
        height: 36,
        borderRadius: 999,
        background: "var(--color-surface-800)",
        border: "1px solid var(--color-border2)",
        overflow: "hidden",
      }}
    >
      {/* sliding thumb */}
      <span
        style={{
          position: "absolute",
          top: 3,
          left: isDark ? 34 : 3,
          width: 28,
          height: 28,
          borderRadius: 999,
          background: isDark
            ? "color-mix(in srgb,var(--color-primary) 30%,var(--color-dark3))"
            : "color-mix(in srgb,var(--color-primary) 13%,transparent)",
          border: isDark
            ? "1px solid color-mix(in srgb,var(--color-primary) 55%,transparent)"
            : "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
          transition: "left 0.22s cubic-bezier(0.4,0,0.2,1)",
          pointerEvents: "none",
        }}
      />

      {/* Sun — click sets light */}
      <button
        onClick={() => setTheme("light")}
        aria-label="Switch to light mode"
        title="Light mode"
        className="absolute inset-y-0 left-0 flex items-center justify-center cursor-pointer"
        style={{ width: 33, zIndex: 1 }}
      >
        <Sun
          size={14}
          style={{
            color: !isDark ? "var(--color-primary)" : "var(--color-muted2)",
            transition: "color 0.2s",
          }}
        />
      </button>

      {/* Moon — click sets dark */}
      <button
        onClick={() => setTheme("dark")}
        aria-label="Switch to dark mode"
        title="Dark mode"
        className="absolute inset-y-0 right-0 flex items-center justify-center cursor-pointer"
        style={{ width: 33, zIndex: 1, paddingLeft: 0, paddingRight: 0 }}
      >
        <Moon
          size={14}
          style={{
            color: isDark ? "var(--color-primary-soft)" : "var(--color-muted2)",
            transition: "color 0.2s",
          }}
        />
      </button>
    </div>
  );
}
