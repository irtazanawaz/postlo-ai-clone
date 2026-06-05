"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTheme } from "next-themes";
import { Smile } from "lucide-react";
import Picker from "@emoji-mart/react";
import data from "@emoji-mart/data";

const Theme = {
  DARK: "dark",
  LIGHT: "light",
} as const;

interface EmojiPickerButtonProps {
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  value: string;
  onChange: (value: string) => void;
}

export default function EmojiPickerButton({
  textareaRef,
  value,
  onChange,
}: EmojiPickerButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<{ bottom: number; left: number } | null>(
    null,
  );
  const [mounted, setMounted] = useState(false);
  
  const { theme } = useTheme();
  
  useEffect(() => setMounted(true), []);

  const isDarkMode = theme === "dark";

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        buttonRef.current?.contains(target) ||
        portalRef.current?.contains(target)
      )
        return;
      setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  if (!mounted) return (
    <button
      className="flex items-center justify-center size-6.5 rounded-md"
      style={{
        color: "var(--color-primary-soft)",
        background: "var(--color-emoji-btn-bg)",
        border: "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
      }}
      disabled
    >
      <Smile size={16} />
    </button>
  );

  const toggle = () => {
    if (!open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setAnchor({
        bottom: window.innerHeight - rect.top + 8,
        left: Math.max(8, Math.min(rect.left, window.innerWidth - 360)),
      });
    }
    setOpen((p) => !p);
  };

  const handleSelect = (emoji: { native: string }) => {
    const textarea = textareaRef.current;
    const native = emoji.native;
    setOpen(false);
    if (!textarea) {
      onChange(value + native);
      return;
    }
    const start = textarea.selectionStart ?? value.length;
    const end = textarea.selectionEnd ?? value.length;
    onChange(value.slice(0, start) + native + value.slice(end));
    requestAnimationFrame(() => {
      const pos = start + native.length;
      textarea.selectionStart = pos;
      textarea.selectionEnd = pos;
      textarea.focus();
    });
  };

  return (
    <>
      <button
        ref={buttonRef}
        onClick={toggle}
        className="flex items-center justify-center size-6.5 rounded-md cursor-pointer transition-opacity hover:opacity-80"
        style={{
          color: "var(--color-primary-soft)",
          background: "var(--color-emoji-btn-bg)",
          border: "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
        }}
        title="Insert emoji"
      >
        <Smile size={16} />
      </button>

      {open &&
        anchor &&
        createPortal(
          <div
            ref={portalRef}
            className="fixed z-9999 top-14 shadow-2xl rounded-xl"
            style={{
              bottom: anchor.bottom,
              left: anchor.left,
            }}
          >
            <Picker
              data={data}
              onEmojiSelect={handleSelect}
              theme={isDarkMode ? Theme.DARK : Theme.LIGHT}
              previewPosition="none"
              skinTonePosition="search"
              set="native"
              perLine={8}
            />
          </div>,
          document.body,
        )}
    </>
  );
}
