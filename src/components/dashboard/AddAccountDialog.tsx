"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import Dialog from "@/components/ui/Dialog";
import Empty from "@/components/ui/Empty";
import PinterestBoardDialog from "@/components/dashboard/PinterestBoardDialog";
import { useApiQuery } from "@/lib/api/useApi";
import { useAuthStore } from "@/lib/stores/authStore";
import { useSocialStore } from "@/lib/stores/socialStore";
import { useSocialConnect } from "@/lib/hooks/useSocialConnect";
import { connectPinterestBoard, type PinterestBoard } from "@/lib/api";
import { getErrorMessage } from "@/lib/utils";
import { PLATFORM_META } from "@/components/dashboard/accountCards";
import type {
  AvailableIntegration,
  AvailableIntegrationsResponse,
} from "@/types/integration";

interface AddAccountDialogProps {
  open: boolean;
  onClose: () => void;
  onConnected?: () => void;
  onPageSelection?: (tmpId: string, provider: string) => void;
}

interface PlatformTileProps {
  platform: AvailableIntegration;
  isConnecting: boolean;
  disabled: boolean;
  onConnect: (identifier: string) => void;
}

function PlatformTile({
  platform,
  isConnecting,
  disabled,
  onConnect,
}: PlatformTileProps) {
  const meta = PLATFORM_META[platform.identifier];
  const color = meta?.color ?? "var(--color-primary)";

  return (
    <button
      onClick={() => onConnect(platform.identifier)}
      disabled={disabled}
      className="flex flex-col items-center justify-center gap-2 px-2 py-4 rounded-xl cursor-pointer transition-all hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed"
      style={{ background: "var(--color-surface-800)", border: "1px solid var(--color-border)" }}
      onMouseEnter={(e) => {
        if (!disabled) e.currentTarget.style.borderColor = color + "60";
      }}
      onMouseLeave={(e) => {
        if (!disabled) e.currentTarget.style.borderColor = "var(--color-border)";
      }}
    >
      <div
        className="flex items-center justify-center rounded-full"
        style={{ width: 44, height: 44, background: color }}
      >
        {meta ? (
          <meta.Icon size={22} color="#fff" />
        ) : (
          <span className="text-white font-bold text-base">
            {platform.name.charAt(0).toUpperCase()}
          </span>
        )}
      </div>
      <p
        className="text-center w-full truncate"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 11,
          fontWeight: 600,
          color: "var(--color-off-white)",
          lineHeight: "1.3",
        }}
        title={platform.toolTip ?? platform.name}
      >
        {isConnecting ? "Connecting…" : platform.name.replace(/\n/g, " ")}
      </p>
    </button>
  );
}

export default function AddAccountDialog({
  open,
  onClose,
  onConnected,
  onPageSelection,
}: AddAccountDialogProps) {
  const isReady = useAuthStore((s) => s.isReady);
  const connectStatus = useSocialStore((s) => s.status);
  const [pendingPinterestId, setPendingPinterestId] = useState<string | null>(
    null,
  );
  const [isSavingBoard, setIsSavingBoard] = useState(false);

  const { startConnect } = useSocialConnect(
    () => {
      onConnected?.();
      onClose();
    },
    (tmpId, provider) => {
      onClose();
      onPageSelection?.(tmpId, provider);
    },
    (integrationId) => {
      onClose();
      setPendingPinterestId(integrationId);
    },
  );

  const handleBoardConfirm = async (board: PinterestBoard) => {
    if (!pendingPinterestId) return;
    setIsSavingBoard(true);
    try {
      await connectPinterestBoard(pendingPinterestId, board.id);
      localStorage.setItem(`pinterest_board_${pendingPinterestId}`, board.id);
      setPendingPinterestId(null);
      onConnected?.();
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to save Pinterest board."));
    } finally {
      setIsSavingBoard(false);
    }
  };

  const handleBoardCancel = () => {
    setPendingPinterestId(null);
  };

  const { data, isLoading } = useApiQuery<AvailableIntegrationsResponse>(
    open && isReady ? "/integrations" : null,
  );
  const platforms = data?.social ?? [];
  const anyConnecting = Object.values(connectStatus).includes("connecting");

  return (
    <>
      <PinterestBoardDialog
        open={pendingPinterestId !== null}
        integrationId={pendingPinterestId ?? ""}
        onConfirm={handleBoardConfirm}
        onCancel={handleBoardCancel}
        isSaving={isSavingBoard}
      />
      <Dialog open={open} onClose={onClose} title="Add Account" maxWidth={600}>
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="h-24 rounded-xl animate-pulse"
                style={{ background: "var(--color-dark4)" }}
              />
            ))}
          </div>
        ) : platforms.length === 0 ? (
          <Empty
            title="No platforms available"
            description="There are no platforms available to connect right now."
          />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 max-h-125 overflow-y-auto">
            {platforms.map((platform) => (
              <PlatformTile
                key={platform.identifier}
                platform={platform}
                isConnecting={
                  connectStatus[platform.identifier] === "connecting"
                }
                disabled={anyConnecting}
                onConnect={startConnect}
              />
            ))}
          </div>
        )}
      </Dialog>
    </>
  );
}
