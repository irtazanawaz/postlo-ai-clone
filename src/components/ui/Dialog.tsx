"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: number;
}

export default function Dialog({
  open,
  onClose,
  title,
  children,
  maxWidth = 560,
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
      />

      <div
        className="relative w-full flex flex-col py-5 max-h-[95vh]"
        style={{
          maxWidth,
          background: "var(--color-dark3)",
          borderRadius: 12,
          padding: "28px 28px 24px",
          boxShadow: "0px 24px 64px rgba(0,0,0,0.6)",
        }}
      >
        <div className="flex items-center justify-between mb-5">
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 20,
              fontWeight: 600,
              color: "var(--color-off-white)",
            }}
          >
            {title}
          </p>
          <button
            onClick={onClose}
            className="flex items-center justify-center size-7 rounded-lg cursor-pointer transition-all hover:opacity-70"
            style={{ color: "var(--color-off-white)" }}
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}
