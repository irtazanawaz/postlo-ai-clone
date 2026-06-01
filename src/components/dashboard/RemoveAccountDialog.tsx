"use client";

import Dialog from "@/components/ui/Dialog";

interface RemoveAccountDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
  title?: string;
  description?: string;
  confirmLabel?: string;
}

export default function RemoveAccountDialog({
  open,
  onClose,
  onConfirm,
  loading = false,
  title = "Remove account?",
  description = "This will remove the account from Postlo. You can reconnect anytime.",
  confirmLabel = "Remove",
}: RemoveAccountDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title={title}>
      <div className="flex flex-col gap-5">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            color: "var(--color-text-soft)",
            lineHeight: 1.5,
          }}
        >
          {description}
        </p>
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold transition-all hover:bg-(--hover-subtle) disabled:opacity-50"
            style={{
              fontFamily: "var(--font-sans)",
              border: "1px solid var(--color-border2)",
              color: "var(--color-text-soft)",
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold transition-all hover:opacity-85 disabled:opacity-50"
            style={{
              fontFamily: "var(--font-sans)",
              background: "#FF3C3C1A",
              border: "1px solid #FF3C3C33",
              color: "#F87171",
            }}
          >
            {loading ? "Removing…" : confirmLabel}
          </button>
        </div>
      </div>
    </Dialog>
  );
}
