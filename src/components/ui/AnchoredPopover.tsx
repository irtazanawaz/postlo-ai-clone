"use client";

import { createPortal } from "react-dom";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type RefObject,
} from "react";

export const ACCOUNT_POPOVER_ATTR = "data-account-popover-root";

export function stopPropagation(
  event:
    | Pick<ReactMouseEvent<HTMLElement>, "stopPropagation">
    | { stopPropagation: () => void },
) {
  event.stopPropagation();
}

export function useAnchoredPopover() {
  const [open, setOpen] = useState(false);
  const [buttonRect, setButtonRect] = useState<DOMRect | null>(null);
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        popoverRef.current &&
        !popoverRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener("mousedown", handleClick);
    }, 0);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open]);

  const toggleOpen = () => {
    if (buttonRef.current) {
      setButtonRect(buttonRef.current.getBoundingClientRect());
    }
    setOpen((value) => !value);
  };

  return {
    open,
    setOpen,
    mounted,
    buttonRect,
    buttonRef,
    popoverRef,
    toggleOpen,
  };
}

interface PortalPopoverProps {
  open: boolean;
  mounted: boolean;
  buttonRect: DOMRect | null;
  popoverRef: RefObject<HTMLDivElement | null>;
  width: number;
  estimatedHeight: number;
  children: ReactNode;
}

export function PortalPopover({
  open,
  mounted,
  buttonRect,
  popoverRef,
  width,
  estimatedHeight,
  children,
}: PortalPopoverProps) {
  if (!mounted || !open || !buttonRect) return null;

  const viewportWidth =
    typeof window !== "undefined" ? window.innerWidth : width + 24;
  const viewportHeight =
    typeof window !== "undefined" ? window.innerHeight : estimatedHeight + 24;
  const viewportPadding = 12;
  const triggerGap = 8;
  const popoverWidth = Math.min(width, viewportWidth - viewportPadding * 2);
  const left = Math.min(
    Math.max(viewportPadding, buttonRect.left),
    viewportWidth - popoverWidth - viewportPadding,
  );
  const spaceBelow =
    viewportHeight - buttonRect.bottom - triggerGap - viewportPadding;
  const spaceAbove = buttonRect.top - triggerGap - viewportPadding;
  const openAbove =
    spaceBelow < Math.min(estimatedHeight, 220) && spaceAbove > spaceBelow;
  const maxHeight = Math.max(160, openAbove ? spaceAbove : spaceBelow);
  const top = openAbove
    ? Math.max(
        viewportPadding,
        buttonRect.top - triggerGap - Math.min(estimatedHeight, maxHeight),
      )
    : Math.min(
        buttonRect.bottom + triggerGap,
        viewportHeight - maxHeight - viewportPadding,
      );

  return createPortal(
    <div
      ref={popoverRef}
      {...{ [ACCOUNT_POPOVER_ATTR]: "true" }}
      className="fixed rounded-xl overflow-hidden"
      style={{
        top,
        left,
        width: popoverWidth,
        maxHeight,
        background: "var(--color-surface-800)",
        border: "1px solid rgba(123,47,255,0.28)",
        boxShadow: "var(--shadow-popover)",
        zIndex: 999999,
      }}
      onClick={stopPropagation}
      onMouseDown={stopPropagation}
    >
      {children}
    </div>,
    document.body,
  );
}
