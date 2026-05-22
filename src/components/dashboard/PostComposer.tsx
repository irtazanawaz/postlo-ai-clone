"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Plug } from "lucide-react";
import MediaUploader from "@/components/dashboard/MediaUploader";
import PublishToAccounts, {
  type PlatformEntry,
} from "@/components/dashboard/PublishToAccounts";
import TikTokPublishDialog from "@/components/dashboard/TikTokPublishDialog";
import Empty from "@/components/ui/Empty";
import { usePublishPlatforms } from "@/lib/hooks/usePublishPlatforms";
import type { MediaItem } from "@/types/media";
import type {
  AccountScheduleSettings,
  ScheduleMode,
  TikTokSettings,
} from "@/types/publish";

export interface PostComposerProps {
  platforms?: PlatformEntry[];
  selectedAccounts: Record<string, Set<string>>;
  accountScheduleSettings: AccountScheduleSettings;
  onToggleAccount: (platformId: string, accountId: string) => void;
  onAccountScheduleModeChange: (
    platformId: string,
    accountId: string,
    mode: ScheduleMode,
  ) => void;
  onAccountScheduledAtChange: (
    platformId: string,
    accountId: string,
    value: string,
  ) => void;
  onPublish: () => void;
  onTikTokPublish?: (settings: TikTokSettings) => Promise<void>;
  onSaveDraft?: () => void;
  isSavingDraft?: boolean;
  uploadedMedia?: MediaItem[];
  onMediaChange?: (media: MediaItem[]) => void;
  onUploadStateChange?: (isUploading: boolean) => void;
  isPublishing?: boolean;
  isEditMode?: boolean;
  mediaKey?: number;
  initialMedia?: MediaItem[];
}

export default function PostComposer({
  platforms: platformsProp,
  selectedAccounts,
  accountScheduleSettings,
  onToggleAccount,
  onAccountScheduleModeChange,
  onAccountScheduledAtChange,
  onPublish,
  onTikTokPublish,
  onSaveDraft,
  isSavingDraft = false,
  uploadedMedia = [],
  onMediaChange,
  onUploadStateChange,
  isPublishing = false,
  isEditMode = false,
  mediaKey,
  initialMedia,
}: PostComposerProps) {
  const { platforms: fetchedPlatforms, isLoading } = usePublishPlatforms();
  const platforms = platformsProp ?? fetchedPlatforms;
  const [tikTokDialogOpen, setTikTokDialogOpen] = useState(false);

  const selectedAccountCount = Object.values(selectedAccounts).reduce(
    (sum, set) => sum + set.size,
    0,
  );

  const isLinkedInOnly =
    selectedAccountCount > 0 &&
    Object.entries(selectedAccounts).every(
      ([platformId, accountIds]) =>
        accountIds.size === 0 || platformId.toLowerCase().includes("linkedin"),
    );

  const hasTikTok = Object.keys(selectedAccounts).some((id) => id === "tiktok");

  const tikTokAccountId = useMemo(() => {
    const ids = selectedAccounts["tiktok"];
    return ids ? [...ids][0] : undefined;
  }, [selectedAccounts]);

  const handlePublishClick = () => {
    if (hasTikTok && onTikTokPublish && tikTokAccountId) {
      setTikTokDialogOpen(true);
    } else {
      onPublish();
    }
  };

  return (
    <>
      <div
        className={
          isEditMode ? "opacity-90 pointer-events-none select-none" : ""
        }
      >
        <p
          className="mb-2"
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: 10,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "var(--color-muted)",
          }}
        >
          Media
        </p>
        <div className="rounded-lg">
          <MediaUploader
            key={mediaKey}
            onMediaChange={onMediaChange}
            onUploadStateChange={onUploadStateChange}
            initialMedia={initialMedia}
            allowDocuments={isLinkedInOnly}
          />
        </div>
      </div>

      <div
        className={
          isEditMode ? "opacity-90 pointer-events-none select-none" : ""
        }
      >
        <p
          className="mb-3"
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: 10,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "var(--color-muted)",
          }}
        >
          Publish To
        </p>

        {isLoading && !platformsProp ? (
          <div className="grid grid-cols-1 2xl:grid-cols-2 gap-2">
            {Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className="h-11 rounded-[10px] animate-pulse"
                style={{ background: "var(--color-dark4)" }}
              />
            ))}
          </div>
        ) : platforms.length === 0 ? (
          <Empty
            icon={Plug}
            py="py-3"
            title="No connected accounts"
            description="Connect a social account to start publishing."
            action={
              <Link
                href="/connected-accounts"
                className="px-4 py-2 rounded-lg text-[12px] font-semibold text-purple-soft hover:opacity-80 transition-opacity"
                style={{
                  background: "color-mix(in srgb,var(--color-purple) 12%,transparent)",
                  border: "1px solid color-mix(in srgb,var(--color-purple) 25%,transparent)",
                }}
              >
                Connect Account
              </Link>
            }
          />
        ) : (
          <PublishToAccounts
            platforms={platforms}
            selectedAccounts={selectedAccounts}
            accountScheduleSettings={accountScheduleSettings}
            onToggleAccount={onToggleAccount}
            onScheduleModeChange={onAccountScheduleModeChange}
            onScheduledAtChange={onAccountScheduledAtChange}
          />
        )}
      </div>

      <div className={`grid gap-4 ${onSaveDraft ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
        <button
          type="button"
          onClick={handlePublishClick}
          disabled={isPublishing}
          className="w-full py-3.5 rounded-[14px] text-white font-semibold text-[15px] cursor-pointer transition-opacity hover:opacity-90 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background: "linear-gradient(135deg,var(--color-purple),var(--color-purple-dark))",
            fontFamily: "var(--font-sans)",
          }}
        >
          {isPublishing
            ? isEditMode
              ? "Updating..."
              : "Publishing..."
            : isEditMode
              ? "Update Post"
              : `Publish to ${selectedAccountCount} Account${selectedAccountCount !== 1 ? "s" : ""}`}
        </button>
        {onSaveDraft && (
          <button
            type="button"
            onClick={onSaveDraft}
            disabled={isSavingDraft || isPublishing}
            className="shrink-0 px-4 py-3.5 w-full rounded-[14px] font-semibold text-[13px] cursor-pointer transition-opacity hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--color-purple-soft)",
              border: "1px solid color-mix(in srgb,var(--color-purple) 60%,transparent)",
              background: "color-mix(in srgb,var(--color-purple) 12%,transparent)",
            }}
          >
            {isSavingDraft ? "Saving…" : "Save as Draft"}
          </button>
        )}
      </div>

      {hasTikTok && tikTokAccountId && onTikTokPublish && (
        <TikTokPublishDialog
          open={tikTokDialogOpen}
          onClose={() => setTikTokDialogOpen(false)}
          integrationId={tikTokAccountId}
          uploadedMedia={uploadedMedia}
          onPublish={async (settings) => {
            await onTikTokPublish(settings);
            setTikTokDialogOpen(false);
          }}
        />
      )}
    </>
  );
}
