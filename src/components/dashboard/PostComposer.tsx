"use client";

import Link from "next/link";
import { Plug } from "lucide-react";
import DateTimePicker from "@/components/ui/DateTimePicker";
import MediaUploader from "@/components/dashboard/MediaUploader";
import PublishToAccounts, { type PlatformEntry } from "@/components/dashboard/PublishToAccounts";
import Empty from "@/components/ui/Empty";
import { usePublishPlatforms } from "@/lib/hooks/usePublishPlatforms";
import type { MediaItem } from "@/types/media";

export type ScheduleMode = "now" | "schedule" | "best";

interface ScheduleTab {
  mode: ScheduleMode;
  label: string;
}

const SCHEDULE_TABS: ScheduleTab[] = [
  { mode: "now", label: "Post Now" },
  { mode: "schedule", label: "Schedule" },
  { mode: "best", label: "🤖 Best Time" },
];

export interface PostComposerProps {
  platforms?: PlatformEntry[];
  selectedAccounts: Record<string, Set<string>>;
  onToggleAccount: (platformId: string, accountId: string) => void;
  scheduleMode: ScheduleMode;
  onScheduleModeChange: (mode: ScheduleMode) => void;
  onPublish: () => void;
  onScheduledAtChange?: (value: string) => void;
  onMediaChange?: (media: MediaItem[]) => void;
  onUploadStateChange?: (isUploading: boolean) => void;
  isPublishing?: boolean;
  mediaKey?: number;
  initialMedia?: MediaItem[];
  mediaInvalid?: boolean;
  mediaError?: string;
}

export default function PostComposer({
  platforms: platformsProp,
  selectedAccounts,
  onToggleAccount,
  scheduleMode,
  onScheduleModeChange,
  onPublish,
  onScheduledAtChange,
  onMediaChange,
  onUploadStateChange,
  isPublishing = false,
  mediaKey,
  initialMedia,
  mediaInvalid = false,
  mediaError,
}: PostComposerProps) {
  const { platforms: fetchedPlatforms, isLoading } = usePublishPlatforms();
  const platforms = platformsProp ?? fetchedPlatforms;

  const selectedAccountCount = Object.values(selectedAccounts).reduce(
    (sum, set) => sum + set.size,
    0
  );

  return (
    <>
      <div>
        <p className="mb-2" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6B6880" }}>Media</p>
        <div
          className="rounded-lg transition-colors"
          style={{ border: mediaInvalid ? "1px solid #EF4444" : "1px solid transparent" }}
        >
          <MediaUploader key={mediaKey} onMediaChange={onMediaChange} onUploadStateChange={onUploadStateChange} initialMedia={initialMedia} />
        </div>
        {mediaError && (
          <p className="mt-2 text-[12px]" style={{ color: "#F87171", fontFamily: "var(--font-sans)" }}>
            {mediaError}
          </p>
        )}
      </div>

      <div>
        <p className="mb-3" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6B6880" }}>Publish To</p>

        {isLoading && !platformsProp ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-5 gap-2">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="h-11 rounded-[10px] animate-pulse" style={{ background: "#252538" }} />
            ))}
          </div>
        ) : platforms.length === 0 ? (
          <Empty
            icon={Plug}
            py="py-3"
            title="No connected accounts"
            description="Connect a social account to start publishing."
            action={
              <Link href="/connected-accounts" className="px-4 py-2 rounded-lg text-[12px] font-semibold text-[#B78FFF] hover:opacity-80 transition-opacity" style={{ background: "rgba(123,47,255,0.12)", border: "1px solid rgba(123,47,255,0.25)" }}>
                Connect Account
              </Link>
            }
          />
        ) : (
          <PublishToAccounts
            platforms={platforms}
            selectedAccounts={selectedAccounts}
            onToggleAccount={onToggleAccount}
          />
        )}
      </div>

      <div>
        <p className="mb-3" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6B6880" }}>Schedule</p>
        <div className="grid grid-cols-3 gap-2">
          {SCHEDULE_TABS.map(({ mode, label }) => {
            const isActive = scheduleMode === mode;
            const isBest = mode === "best";
            return (
              <button key={mode} onClick={() => onScheduleModeChange(mode)}
                disabled={isBest}
                className={[
                  "py-2.5 rounded-[10px] text-[12px] font-semibold transition-all duration-200 border",
                  isBest
                    ? "cursor-not-allowed opacity-50 bg-[#252538] text-[#6B6880] border-[#FFFFFF0F]"
                    : isActive
                      ? "cursor-pointer bg-[rgba(123,47,255,0.2)] text-off-white border-[rgba(123,47,255,0.45)]"
                      : "cursor-pointer bg-[#252538] text-[#6B6880] border-[#FFFFFF0F] hover:bg-[rgba(123,47,255,0.08)] hover:border-[rgba(123,47,255,0.2)] hover:text-[#9A98AA]",
                ].join(" ")}
                style={{ fontFamily: "var(--font-sans)" }}>
                {label}
              </button>
            );
          })}
        </div>

        {scheduleMode === "schedule" && (
          <div style={{ paddingTop: "14px" }}>
            <DateTimePicker onChange={onScheduledAtChange} />
          </div>
        )}
      </div>

      <button onClick={onPublish} disabled={isPublishing}
        className="w-full py-3.5 rounded-[14px] text-white font-semibold text-[15px] cursor-pointer transition-opacity hover:opacity-90 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ background: "linear-gradient(135deg,#7B2FFF,#5B0FDF)", fontFamily: "var(--font-sans)" }}>
        {isPublishing ? "Publishing…" : `🚀 Publish to ${selectedAccountCount} Account${selectedAccountCount !== 1 ? "s" : ""}`}
      </button>
    </>
  );
}
