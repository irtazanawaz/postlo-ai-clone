"use client";

import DateTimePicker from "@/components/ui/DateTimePicker";
import MediaUploader from "@/components/dashboard/MediaUploader";
import PublishToAccounts, { type PlatformEntry } from "@/components/dashboard/PublishToAccounts";
import { usePublishPlatforms } from "@/lib/hooks/usePublishPlatforms";
import type { MediaItem } from "@/lib/api/media";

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
        <MediaUploader onMediaChange={onMediaChange} onUploadStateChange={onUploadStateChange} />
      </div>

      <div>
        <p className="mb-3" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6B6880" }}>Publish To</p>

        {isLoading && !platformsProp ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-2">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="h-11 rounded-[10px] animate-pulse" style={{ background: "#252538" }} />
            ))}
          </div>
        ) : platforms.length === 0 ? (
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#6B6880" }}>
            No connected accounts. Add one in Connected Accounts.
          </p>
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
                  "py-2.5 rounded-[10px] text-[12px] font-semibold cursor-pointer transition-all duration-200 border",
                  isActive
                    ? isBest
                      ? "text-[#00D4C8] border-[rgba(0,212,200,0.3)] bg-[linear-gradient(135deg,rgba(0,212,200,0.12)_0%,rgba(59,139,255,0.1)_100%)]"
                      : "bg-[rgba(123,47,255,0.2)] text-off-white border-[rgba(123,47,255,0.45)]"
                    : "bg-[#252538] text-[#6B6880] border-[#FFFFFF0F] hover:bg-[rgba(123,47,255,0.08)] hover:border-[rgba(123,47,255,0.2)] hover:text-[#9A98AA]",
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
