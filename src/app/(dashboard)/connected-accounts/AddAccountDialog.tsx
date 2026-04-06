"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import Dialog from "@/components/ui/Dialog";
import { apiRequest, ApiError } from "@/lib/api";
import { useApiSWR } from "@/lib/api/useApi";
import { PLATFORM_META } from "@/components/dashboard/accountCards";
import Empty from "@/components/ui/Empty";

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
  const [connecting, setConnecting] = useState<string | null>(null);

  const { data, isLoading } = useApiSWR<IntegrationsResponse>(open ? "/integrations" : null);
  const platforms = [...(data?.social ?? []), ...(data?.article ?? [])];

  const handleConnect = async (platform: Integration) => {
    setConnecting(platform.identifier);
    try {
      await apiRequest({ url: "/social-accounts/connect", method: "POST", data: { platformSlug: platform.identifier } });
      toast.success(`${platform.name} connected successfully`);
      onConnected?.();
      onClose();
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Failed to connect");
    } finally {
      setConnecting(null);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} title="Add Account" maxWidth={680}>
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {Array.from({ length: 8 }).map((_, i) => (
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
            const isConnecting = connecting === platform.identifier;

            return (
              <button
                key={platform.identifier}
                onClick={() => handleConnect(platform)}
                disabled={isConnecting || !!connecting}
                className="flex flex-col items-center justify-center gap-2 px-2 py-4 rounded-xl cursor-pointer transition-all hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: "#1E1E2E", border: "1px solid #FFFFFF0F" }}
                onMouseEnter={e => { if (!connecting) (e.currentTarget as HTMLButtonElement).style.borderColor = color + "60"; }}
                onMouseLeave={e => { if (!connecting) (e.currentTarget as HTMLButtonElement).style.borderColor = "#FFFFFF0F"; }}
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
