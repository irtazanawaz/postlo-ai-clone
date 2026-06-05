"use client";

import { useState, useCallback } from "react";
import { useToaster, ToastBar } from "react-hot-toast";
import type { Toast } from "react-hot-toast";

const PROGRESS_COLOR: Record<string, string> = {
  success: "linear-gradient(90deg, #22D46B, #00D4C8)",
  error: "linear-gradient(90deg, #ef4444, #f97316)",
  loading: "linear-gradient(90deg, var(--color-primary), #00D4C8)",
  blank: "linear-gradient(90deg, var(--color-primary), #00D4C8)",
  custom: "linear-gradient(90deg, var(--color-primary), #00D4C8)",
};

interface ToastItemProps {
  t: Toast;
  offset: number;
  paused: boolean;
  onHeight: (id: string, height: number) => void;
}

function ToastItem({ t, offset, paused, onHeight }: ToastItemProps) {
  const duration = t.duration ?? 4000;
  const progressColor = PROGRESS_COLOR[t.type] ?? PROGRESS_COLOR.blank;

  const ref = useCallback(
    (el: HTMLDivElement | null) => {
      if (el) onHeight(t.id, el.getBoundingClientRect().height);
    },
    [t.id, onHeight],
  );

  return (
    <div
      ref={ref}
      style={{
        position: "absolute",
        top: -3,
        right: 0,
        transform: `translateY(${offset}px)`,
        transition: "transform 0.35s cubic-bezier(0.21,1.02,0.73,1)",
      }}
    >
      <ToastBar
        toast={t}
        style={{
          position: "relative",
          overflow: "hidden",
          background: "var(--color-dark3)",
          color: "var(--color-off-white)",
          padding: "8px 2px 8px 12px",
          border: "1.5px solid color-mix(in srgb,var(--color-primary) 50%,transparent)",
          borderRadius: "0.75rem",
          fontSize: "13px",
          fontFamily: "var(--font-sans)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.45)",
          minWidth: 260,
          maxWidth: 360,
          animation: `${t.visible ? "toastIn" : "toastOut"} 0.25s ease forwards`,
        }}
      >
        {({ icon, message }) => (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 2.5 }}>
              {icon}
              {message}
            </div>

            {duration !== Infinity && (
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  overflow: "hidden",
                  borderRadius: "0 0 0.75rem 0.75rem",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: "100%",
                    transformOrigin: "left center",
                    background: progressColor,
                    animation: `toastProgress ${duration}ms linear forwards`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                />
              </div>
            )}
          </>
        )}
      </ToastBar>
    </div>
  );
}

export default function CustomToaster() {
  const { toasts, handlers } = useToaster({
    duration: 4000,
    success: { iconTheme: { primary: "var(--color-primary)", secondary: "#fff" } },
    error: { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
  });
  const { startPause, endPause, calculateOffset, updateHeight } = handlers;
  const [paused, setPaused] = useState(false);

  return (
    <div
      style={{ position: "fixed", top: 16, right: 16, zIndex: 9999 }}
      onMouseEnter={() => {
        setPaused(true);
        startPause();
      }}
      onMouseLeave={() => {
        setPaused(false);
        endPause();
      }}
    >
      {toasts.map((t) => (
        <ToastItem
          key={t.id}
          t={t}
          offset={calculateOffset(t, { reverseOrder: false, gutter: 10 })}
          paused={paused}
          onHeight={updateHeight}
        />
      ))}
    </div>
  );
}
