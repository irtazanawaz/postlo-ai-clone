"use client";

import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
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
}

export default function PlatformDeleteResultDialog({ open, onClose, platforms }: Props) {
  const deleted = platforms.filter((p) => isPlatformDeletable(p.platform));
  const notSupported = platforms.filter((p) => !isPlatformDeletable(p.platform));
  const allDeleted = notSupported.length === 0;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={allDeleted ? "Deleted Successfully" : "Unable to delete on some platforms"}
      maxWidth={440}
    >
      <div className="flex flex-col gap-4">
        {!allDeleted && (
          <div className="flex items-start gap-3 px-3 py-3 rounded-xl" style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.25)" }}>
            <AlertTriangle size={16} color="#F59E0B" className="shrink-0 mt-0.5" />
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--color-muted3)", lineHeight: 1.6 }}>
              The post was deleted on some platforms. Others don't support deletion via integration.
            </p>
          </div>
        )}

        {[
          { label: "Deleted Successfully", items: deleted, icon: <CheckCircle2 size={18} color="#22D46B" /> },
          { label: "Not Supported", items: notSupported, icon: <XCircle size={18} color="#EF4444" /> },
        ].map(({ label, items, icon }) =>
          items.length > 0 ? (
            <div key={label} className="flex flex-col gap-1.5">
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 600, color: "var(--color-off-white)", marginBottom: 4 }}>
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
          onClick={onClose}
          className="w-full py-3 rounded-xl font-semibold text-[13px] text-white cursor-pointer transition-opacity hover:opacity-90"
          style={{ background: "linear-gradient(135deg,var(--color-purple),var(--color-purple-dark))", fontFamily: "var(--font-sans)" }}
        >
          Done
        </button>
      </div>
    </Dialog>
  );
}
