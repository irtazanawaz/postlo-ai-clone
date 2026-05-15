"use client";

import Dialog from "@/components/ui/Dialog";

interface DeleteConfirmDialogProps {
  open: boolean;
  title?: string;
  isDeleting?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteConfirmDialog({
  open,
  title = "Delete",
  isDeleting = false,
  onClose,
  onConfirm,
}: DeleteConfirmDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title={title} maxWidth={420}>
      <div className="flex flex-col gap-6">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            color: "var(--color-muted2)",
            lineHeight: 1.6,
          }}
        >
          Are you sure you want to delete this post? This action cannot be
          undone.
        </p>
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors hover:bg-(--hover-subtle)"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--color-muted3)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isDeleting}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold transition-opacity hover:opacity-90 disabled:opacity-50 flex items-center gap-2"
            style={{
              fontFamily: "var(--font-sans)",
              background: "#EF4444",
              color: "#fff",
              minWidth: 80,
              justifyContent: "center",
            }}
          >
            {isDeleting && (
              <span className="size-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin shrink-0" />
            )}
            {isDeleting ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </Dialog>
  );
}
