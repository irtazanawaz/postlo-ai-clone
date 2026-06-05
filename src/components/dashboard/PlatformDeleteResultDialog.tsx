"use client";

import { Trash2, CheckCircle2, XCircle } from "lucide-react";
import Dialog from "@/components/ui/Dialog";
import { PLATFORM_ICON_SRC, isPlatformDeletable } from "@/types/platformSupport";

export { isPlatformDeletable };

export interface PlatformDeleteEntry {
  id: string;
  platform: string;
  platformName: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  platforms: PlatformDeleteEntry[];
  onConfirm: () => void;
  isDeleting?: boolean;
  allUnpublished?: boolean;
}

export default function PlatformDeleteResultDialog({ open, onClose, platforms, onConfirm, isDeleting, allUnpublished }: Props) {
  const deletable = platforms.filter((p) => isPlatformDeletable(p.platform));
  const notSupported = platforms.filter((p) => !isPlatformDeletable(p.platform));

  return (
    <Dialog open={open} onClose={onClose} title="Delete Post" maxWidth={440}>
      <div className="flex flex-col gap-4">
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--color-muted3)", lineHeight: 1.6 }}>
          {allUnpublished
            ? "This will permanently delete the selected post(s). This action cannot be undone."
            : notSupported.length > 0
              ? "Some platforms don't support deletion — you'll need to remove those manually on the platform."
              : "This will permanently delete the post from all selected platforms."}
        </p>

        {!allUnpublished && [
          { label: "Will be deleted from platforms", items: deletable, icon: <CheckCircle2 size={18} color="#22D46B" /> },
          { label: "Cannot be deleted from platforms", items: notSupported, icon: <XCircle size={18} color="#EF4444" /> },
        ].map(({ label, items, icon }) =>
          items.length > 0 ? (
            <div key={label} className="flex flex-col gap-1.5">
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 600, color: "var(--color-off-white)", marginBottom: 2 }}>
                {label}
              </p>
              {items.map((p) => (
                <div key={p.id} className="flex items-center justify-between px-3 py-2.5 rounded-xl" style={{ background: "var(--color-dark4)", border: "1px solid var(--color-border)" }}>
                  <div className="flex items-center gap-2.5">
                    {PLATFORM_ICON_SRC[p.platform] && (
                      <img src={PLATFORM_ICON_SRC[p.platform]} alt={p.platform} width={20} height={20} className="rounded-full object-contain" />
                    )}
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--color-off-white)" }}>{p.platformName}</span>
                  </div>
                  {icon}
                </div>
              ))}
            </div>
          ) : null
        )}

        <button
          onClick={onConfirm}
          disabled={isDeleting}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-[13px] cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: "rgba(239,68,68,0.9)", fontFamily: "var(--font-sans)", color: "#fff" }}
        >
          {isDeleting ? (
            <><div className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Deleting…</>
          ) : (
            <><Trash2 size={14} /> Delete</>
          )}
        </button>

        <button
          onClick={onClose}
          disabled={isDeleting}
          className="w-full py-2.5 rounded-xl font-semibold text-[13px] cursor-pointer transition-opacity hover:opacity-70 disabled:opacity-50"
          style={{ fontFamily: "var(--font-sans)", color: "var(--color-muted3)", background: "var(--color-dark4)", border: "1px solid var(--color-border)" }}
        >
          Cancel
        </button>
      </div>
    </Dialog>
  );
}
