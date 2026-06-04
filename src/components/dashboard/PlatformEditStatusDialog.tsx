"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import Dialog from "@/components/ui/Dialog";
import { PLATFORM_ICON_SRC, isPlatformEditable } from "@/types/platformSupport";

export { isPlatformEditable };

export interface PlatformEntry {
  id: string;
  platform: string;
  platformName: string;
  accountName: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  platforms: PlatformEntry[];
  onProceed: () => void;
}

export default function PlatformEditStatusDialog({ open, onClose, platforms, onProceed }: Props) {
  return (
    <Dialog open={open} onClose={onClose} title="Edit Post" maxWidth={420}>
      <div className="flex flex-col gap-4">
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--color-muted3)", lineHeight: 1.6 }}>
          This post is published on multiple platforms. Some platforms don't support editing — you'll need to update those manually on the platform.
        </p>

        <div className="flex flex-col gap-2">
          {platforms.map((p) => {
            const editable = isPlatformEditable(p.platform);
            return (
              <div
                key={p.id}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl"
                style={{ background: "var(--color-dark4)", border: "1px solid var(--color-border)" }}
              >
                <div className="flex items-center gap-2.5">
                  {editable
                    ? <CheckCircle2 size={16} color="#22D46B" />
                    : <XCircle size={16} color="#EF4444" />}
                  {PLATFORM_ICON_SRC[p.platform] && (
                    <img src={PLATFORM_ICON_SRC[p.platform]} alt={p.platform} width={18} height={18} className="rounded-sm object-contain" />
                  )}
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 500, color: "var(--color-off-white)" }}>
                    {p.platformName}
                  </span>
                </div>
                <span
                  className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                  style={editable
                    ? { color: "#22D46B", background: "rgba(34,212,107,0.12)", border: "1px solid rgba(34,212,107,0.25)" }
                    : { color: "#EF4444", background: "rgba(239,68,68,0.10)", border: "1px solid rgba(239,68,68,0.25)" }}
                >
                  {editable ? "Editable" : "Not Supported"}
                </span>
              </div>
            );
          })}
        </div>

        <button
          onClick={onProceed}
          className="w-full py-3 rounded-xl font-semibold text-[13px] text-white cursor-pointer transition-opacity hover:opacity-90"
          style={{ background: "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))", fontFamily: "var(--font-sans)" }}
        >
          Update Supported Platforms
        </button>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl font-semibold text-[13px] cursor-pointer transition-opacity hover:opacity-70"
          style={{ fontFamily: "var(--font-sans)", color: "var(--color-muted3)", background: "var(--color-dark4)", border: "1px solid var(--color-border)" }}
        >
          Cancel
        </button>
      </div>
    </Dialog>
  );
}
