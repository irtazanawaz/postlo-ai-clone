"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMediaTransferStore } from "@/lib/stores/mediaTransferStore";
import { useDraftPostStore } from "@/lib/stores/draftPostStore";
import toast from "react-hot-toast";
import PostComposer, { type ScheduleMode } from "@/components/dashboard/PostComposer";
import PostPreview from "@/components/dashboard/PostPreview";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { createPost, ApiError, type MediaItem } from "@/lib/api";
import { usePostPreview } from "@/lib/hooks/usePostPreview";
import { MAX_CAPTION_LENGTH, validatePublishPost } from "@/lib/validation/publishPost";
import Image from "next/image";

interface CreatePostProps {
  initialCaption: string;
}

const CreatePost = ({ initialCaption }: CreatePostProps) => {
  const router = useRouter();
  const draft = useDraftPostStore();
  const [caption, setCaption] = useState(draft.caption || initialCaption);
  const [selectedAccounts, setSelectedAccounts] = useState<Record<string, Set<string>>>({});
  const [scheduleMode, setScheduleMode] = useState<ScheduleMode>("now");
  const [scheduledAt, setScheduledAt] = useState("");
  const setPendingMedia = useMediaTransferStore((s) => s.setPendingMedia);
  const [uploadedMedia, setUploadedMedia] = useState<MediaItem[]>(
    () => draft.uploadedMedia.length > 0 ? draft.uploadedMedia : useMediaTransferStore.getState().pendingMedia
  );

  useEffect(() => { setPendingMedia([]); }, [setPendingMedia]);
  useEffect(() => {
    if (!caption && draft.caption) {
      setCaption(draft.caption);
    }

    if (uploadedMedia.length === 0 && draft.uploadedMedia.length > 0) {
      setUploadedMedia(draft.uploadedMedia);
    }
  }, [caption, uploadedMedia.length, draft.caption, draft.uploadedMedia]);
  useEffect(() => { draft.setCaption(caption); }, [caption]);
  useEffect(() => { draft.setUploadedMedia(uploadedMedia); }, [uploadedMedia]);
  const [isMediaUploading, setIsMediaUploading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [mediaKey, setMediaKey] = useState(0);
  const [validationErrors, setValidationErrors] = useState<{ caption?: string; media?: string }>({});
  const hasVisibleValidationErrors = Boolean(validationErrors.caption || validationErrors.media);
  const isCaptionLimitReached = caption.length >= MAX_CAPTION_LENGTH;

  useEffect(() => {
    if (!hasVisibleValidationErrors) return;

    const validation = validatePublishPost({
      caption,
      uploadedMedia,
      selectedAccounts,
      scheduleMode,
      scheduledAt,
      isMediaUploading,
    });

    setValidationErrors(validation.ok ? {} : validation.errors ?? {});
  }, [
    caption,
    uploadedMedia,
    selectedAccounts,
    scheduleMode,
    scheduledAt,
    isMediaUploading,
    hasVisibleValidationErrors,
  ]);

  const { platforms, firstUsername, extraCount, boardByAccountId } = usePostPreview(selectedAccounts);

  const toggleAccount = (platformId: string, accountId: string) => {
    setSelectedAccounts(prev => {
      const current = new Set(prev[platformId] ?? []);
      if (current.has(accountId)) {
        current.delete(accountId);
      } else {
        current.add(accountId);
      }

      if (current.size === 0) {
        const { [platformId]: _removed, ...rest } = prev;
        return rest;
      }

      return { ...prev, [platformId]: current };
    });
  };

  const buildSettings = (platformId: string, accountId: string) => {
    const pid = platformId.toLowerCase();
    if (pid.includes("youtube")) {
      const firstLine = caption.replace(/<[^>]+>/g, "").split("\n").map(l => l.trim()).find(l => l.length > 0) ?? "";
      const title = firstLine.slice(0, 100) || "My Video";
      return { title, type: "public" as const };
    }
    if (pid.includes("pinterest")) {
      return { post_type: "post" as const, who_can_reply_post: "everyone" as const, board: boardByAccountId.get(accountId) };
    }
    return { post_type: "post" as const, who_can_reply_post: "everyone" as const };
  };

  const handlePublish = async () => {
    const validation = validatePublishPost({
      caption,
      uploadedMedia,
      selectedAccounts,
      scheduleMode,
      scheduledAt,
      isMediaUploading,
    });
    if (!validation.ok) {
      setValidationErrors(validation.errors ?? {});
      toast.error(validation.toastMessage);
      return;
    }
    setValidationErrors({});

    const type = scheduleMode === "schedule" ? "schedule" : "now";
    const date = scheduleMode === "schedule" ? scheduledAt : new Date().toISOString();

    const posts = Object.entries(selectedAccounts).flatMap(([platformId, accountSet]) =>
      [...accountSet].map((id) => ({
        integration: { id },
        settings: buildSettings(platformId, id),
        value: [{ content: caption, delay: 0, image: uploadedMedia }],
      }))
    );

    try {
      setIsPublishing(true);
      await createPost({ type, shortLink: false, date, tags: [], posts });
      toast.success(scheduleMode === "schedule" ? "Post scheduled!" : "Post published!");
      setCaption("");
      setUploadedMedia([]);
      setSelectedAccounts({});
      setScheduleMode("now");
      setScheduledAt("");
      setMediaKey(k => k + 1);
      draft.clearDraft();
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Failed to publish. Please try again.");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="p-3 sm:p-4 lg:p-6 min-h-full" style={{ background: "#12121a" }}>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">

        <div className="rounded-2xl border border-border overflow-hidden" style={{ background: "#1E1E2E" }}>
          <div className="flex items-center justify-between px-4 sm:px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>
              Compose Post
            </span>
          </div>

          <div className="p-4 sm:p-5 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-lg px-4 py-3.5 gap-3"
              style={{ background: "linear-gradient(92.46deg,rgba(0,212,200,0.08) 0%,rgba(123,47,255,0.1) 100%)", border: "1px solid #00D4C82E" }}>
              <div className="flex items-center gap-3">
                <Image src="/icons/✍️.png" alt="AI Post Writer" width={22} height={22} className="shrink-0" />
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#00D4C8" }}>AI Post Writer</p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>Describe your idea — AI writes the full caption</p>
                </div>
              </div>
              <button onClick={() => router.push(`/ai-post-writer${caption.trim() ? `?prompt=${encodeURIComponent(caption.trim())}` : ""}`)}
                className="sm:shrink-0 flex items-center justify-center gap-1.5 px-4 py-2 rounded-[9px] text-white cursor-pointer transition-opacity hover:opacity-90 text-[12px] font-semibold"
                style={{ background: "linear-gradient(106.06deg,#00D4C8 0%,#3B8BFF 100%)", fontFamily: "var(--font-sans)" }}>
                <span style={{ color: "#0A0A0F", fontSize: 11, fontWeight: 700 }}>Generate →</span>
              </button>
            </div>
            <div
              className="rounded-lg p-4 transition-colors"
              style={{
                background: "#232330",
                border: validationErrors.caption ? "1px solid #EF4444" : "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <textarea
                value={caption}
                onChange={e => {
                  const nextCaption = e.target.value;
                  setCaption(nextCaption);
                  if (nextCaption.trim().length > 0 || uploadedMedia.length > 0) {
                    setValidationErrors({});
                  }
                }}
                rows={5}
                maxLength={MAX_CAPTION_LENGTH}
                placeholder="What do you want to share today? Write your caption here..."
                className="w-full bg-transparent outline-none resize-none placeholder:text-[#5A5870]"
                style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "#f0eef8", lineHeight: 1.7 }}
              />
            </div>
            {validationErrors.caption && (
              <p className="text-[12px]" style={{ color: "#F87171", fontFamily: "var(--font-sans)" }}>
                {validationErrors.caption}
              </p>
            )}

            <div className="flex items-center justify-between">
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: isCaptionLimitReached ? "#F59E0B" : "#6B6880" }}>
                {caption.length} / {MAX_CAPTION_LENGTH.toLocaleString()}
              </span>
              <button
                onClick={() => { setCaption(""); setUploadedMedia([]); setMediaKey(k => k + 1); draft.clearDraft(); }}
                className="px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-white/5"
                style={{ fontFamily: "var(--font-sans)", color: "#8A88A0", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                Clear
              </button>
            </div>
            {isCaptionLimitReached && !validationErrors.caption && (
              <p className="text-[12px] -mt-3" style={{ color: "#F59E0B", fontFamily: "var(--font-sans)" }}>
                Maximum 2200 characters reached.
              </p>
            )}

            <PostComposer
              platforms={platforms}
              selectedAccounts={selectedAccounts}
              onToggleAccount={toggleAccount}
              scheduleMode={scheduleMode}
              onScheduleModeChange={setScheduleMode}
              onScheduledAtChange={setScheduledAt}
              onMediaChange={(media) => {
                setUploadedMedia(media);
                if (media.length > 0 || caption.trim().length > 0) {
                  setValidationErrors({});
                }
              }}
              onUploadStateChange={setIsMediaUploading}
              onPublish={handlePublish}
              isPublishing={isPublishing}
              mediaKey={mediaKey}
              initialMedia={uploadedMedia.length > 0 ? uploadedMedia : undefined}
            />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <PostPreview
            caption={caption}
            firstUsername={firstUsername}
            extraCount={extraCount}
            uploadedMedia={uploadedMedia}
          />
        </div>

      </div>

    </div>
  );
};

export default withPageTitle("Create Post", CreatePost, "Write & generate your post");
