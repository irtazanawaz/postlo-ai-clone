"use client";

import Dialog from "@/components/ui/Dialog";
import Empty from "@/components/ui/Empty";
import { useApiSWR } from "@/lib/api/useApi";
import { useAuthStore } from "@/lib/stores/authStore";
import { useSocialStore } from "@/lib/stores/socialStore";
import { useSocialConnect } from "@/lib/hooks/useSocialConnect";
import { PLATFORM_META } from "@/components/dashboard/accountCards";

interface Integration {
  name: string;
  identifier: string;
  toolTip?: string;
  editor: string;
  isExternal: boolean;
  isWeb3: boolean;
}

interface IntegrationsResponse {
  social: Integration[];
  article: Integration[];
}

interface AddAccountDialogProps {
  open: boolean;
  onClose: () => void;
  onConnected?: () => void;
}

export default function AddAccountDialog({ open, onClose, onConnected }: AddAccountDialogProps) {
  const isReady = useAuthStore((s) => s.isReady);
  const connectStatus = useSocialStore((s) => s.status);
  const { startConnect } = useSocialConnect(() => {
    onConnected?.();
    onClose();
  });

  const { data, isLoading } = useApiSWR<IntegrationsResponse>(open && isReady ? "/integrations" : null);
  const platforms = data?.social ?? [];

  const anyConnecting = Object.values(connectStatus).includes("connecting");

  return (
    <Dialog open={open} onClose={onClose} title="Add Account" maxWidth={680}>
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="h-24 rounded-xl animate-pulse" style={{ background: "#252538" }} />
          ))}
        </div>
      ) : platforms.length === 0 ? (
        <Empty
          title="No platforms available"
          description="There are no integrations available to connect right now."
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 max-h-125 overflow-y-auto">
          {platforms.map(platform => {
            const meta = PLATFORM_META[platform.identifier];
            const color = meta?.color ?? "#7B2FFF";
            const status = connectStatus[platform.identifier];
            const isConnecting = status === "connecting";

            return (
              <button
                key={platform.identifier}
                onClick={() => startConnect(platform.identifier)}
                disabled={anyConnecting}
                className="flex flex-col items-center justify-center gap-2 px-2 py-4 rounded-xl cursor-pointer transition-all hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: "#1E1E2E", border: "1px solid #FFFFFF0F" }}
                onMouseEnter={e => { if (!anyConnecting) (e.currentTarget as HTMLButtonElement).style.borderColor = color + "60"; }}
                onMouseLeave={e => { if (!anyConnecting) (e.currentTarget as HTMLButtonElement).style.borderColor = "#FFFFFF0F"; }}
              >
                <div className="flex items-center justify-center rounded-full" style={{ width: 44, height: 44, background: color }}>
                  {meta ? (
                    <meta.Icon size={22} color="#fff" />
                  ) : (
                    <span className="text-white font-bold text-base">{platform.name.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                <p
                  className="text-center w-full truncate"
                  style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, color: "#F0EEF8", lineHeight: "1.3" }}
                  title={platform.toolTip || platform.name}
                >
                  {isConnecting ? "Connecting…" : platform.name.replace(/\n/g, " ")}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </Dialog>
  );
}
