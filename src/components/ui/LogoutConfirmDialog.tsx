"use client";

import Dialog from "@/components/ui/Dialog";

interface LogoutConfirmDialogProps {
  open: boolean;
  isLoading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function LogoutConfirmDialog({
  open,
  isLoading = false,
  onClose,
  onConfirm,
}: LogoutConfirmDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title="Log out" maxWidth={420}>
      <div className="flex flex-col gap-6">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            color: "var(--color-muted2)",
            lineHeight: 1.6,
          }}
        >
          Are you sure you want to log out?
        </p>
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors hover:bg-(--hover-subtle) disabled:opacity-50"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--color-muted3)",
              border: "1px solid var(--color-border2)",
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold transition-opacity hover:opacity-90 disabled:opacity-50 flex items-center gap-2"
            style={{
              fontFamily: "var(--font-sans)",
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
              minWidth: 80,
              justifyContent: "center",
            }}
          >
            {isLoading && (
              <span className="size-3.5 rounded-full border-2 border-on-primary/30 border-t-on-primary animate-spin shrink-0" />
            )}
            {isLoading ? "Logging out…" : "Log out"}
          </button>
        </div>
      </div>
    </Dialog>
  );
}
