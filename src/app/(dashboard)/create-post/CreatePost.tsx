"use client";

import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import PostComposer, { type ScheduleMode } from "@/components/dashboard/PostComposer";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { createPost, ApiError, type MediaItem } from "@/lib/api";

interface CreatePostProps {
  initialCaption: string;
}

const CreatePost = ({ initialCaption }: CreatePostProps) => {
  const [caption, setCaption]               = useState(initialCaption);
  const [selectedAccounts, setSelectedAccounts] = useState<Record<string, Set<string>>>({});
  const [scheduleMode, setScheduleMode]     = useState<ScheduleMode>("best");
  const [scheduledAt, setScheduledAt]       = useState("");
  const [uploadedMedia, setUploadedMedia]   = useState<MediaItem[]>([]);
  const [isMediaUploading, setIsMediaUploading] = useState(false);
  const [isPublishing, setIsPublishing]     = useState(false);

  const toggleAccount = (platformId: string, accountId: string) => {
    setSelectedAccounts(prev => {
      const current = new Set(prev[platformId] ?? []);
      current.has(accountId) ? current.delete(accountId) : current.add(accountId);
      return { ...prev, [platformId]: current };
    });
  };

  const buildSettings = (platformId: string) => {
    if (platformId === "youtube") {
      const title = caption.replace(/<[^>]+>/g, "").split("\n")[0].trim().slice(0, 100) || "My Video";
      return { title, type: "public" as const };
    }
    if (platformId === "x") {
      return { post_type: "post" as const, who_can_reply_post: "everyone" as const };
    }
    return { post_type: "post" as const, who_can_reply_post: "everyone" as const };
  };

  const handlePublish = async () => {
    const accountIds = Object.values(selectedAccounts).flatMap((s) => [...s]);
    if (accountIds.length === 0) {
      toast.error("Select at least one account to publish to.");
      return;
    }
    if (!caption.trim()) {
      toast.error("Write something before publishing.");
      return;
    }
    if (scheduleMode === "schedule" && !scheduledAt) {
      toast.error("Pick a date and time to schedule.");
      return;
    }
    if (isMediaUploading) {
      toast.error("Please wait for media to finish uploading.");
      return;
    }

    const type = scheduleMode === "schedule" ? "schedule" : "now";
    const date = scheduleMode === "schedule" ? scheduledAt : new Date().toISOString();

    const posts = Object.entries(selectedAccounts).flatMap(([platformId, accountSet]) =>
      [...accountSet].map((id) => ({
        integration: { id },
        settings: buildSettings(platformId),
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
      setScheduleMode("best");
      setScheduledAt("");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Failed to publish. Please try again.");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="p-4 lg:p-6 min-h-full" style={{ background: "#12121a" }}>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">

        <div className="rounded-2xl border border-border overflow-hidden" style={{ background: "#1E1E2E" }}>
          <div className="flex items-center px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>
              Compose Post
            </span>
          </div>

          <div className="p-5 flex flex-col gap-5">
            <div className="rounded-lg p-4" style={{ background: "#232330", border: "1px solid rgba(255,255,255,0.07)" }}>
              <textarea
                value={caption}
                onChange={e => setCaption(e.target.value)}
                rows={5}
                placeholder="What do you want to share today? Write your caption here..."
                className="w-full bg-transparent outline-none resize-none placeholder:text-[#5A5870]"
                style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "#f0eef8", lineHeight: 1.7 }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#6B6880" }}>
                {caption.length} / 2,200
              </span>
              <button
                onClick={() => setCaption("")}
                className="px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-white/5"
                style={{ fontFamily: "var(--font-sans)", color: "#8A88A0", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                Clear
              </button>
            </div>

            <PostComposer
              selectedAccounts={selectedAccounts}
              onToggleAccount={toggleAccount}
              scheduleMode={scheduleMode}
              onScheduleModeChange={setScheduleMode}
              onScheduledAtChange={setScheduledAt}
              onMediaChange={setUploadedMedia}
              onUploadStateChange={setIsMediaUploading}
              onPublish={handlePublish}
              isPublishing={isPublishing}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-border pb-2" style={{ background: "#1E1E2E" }}>
            <div className="px-4 py-3.5">
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#F0EEF8" }}>
                Post Preview
              </span>
            </div>
            <div className="px-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className="size-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ background: "linear-gradient(135deg,#7B2FFF,#FF6B4A)" }}
                  >
                    S
                  </div>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 600, color: "#f0eef8" }}>
                    @saramitchell
                  </span>
                </div>
              </div>

              <div
                className="w-full rounded-[10px] flex items-center justify-center mb-3"
                style={{
                  aspectRatio: "1",
                  background: uploadedMedia[0]
                    ? "none"
                    : "linear-gradient(135deg, rgba(123,47,255,0.2) 0%, rgba(255,107,74,0.15) 100%)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  overflow: "hidden",
                }}
              >
                {uploadedMedia[0] ? (
                  /\.(mp4|mov|webm|mkv|avi)(\?|$)/i.test(uploadedMedia[0].path) ? (
                    <video src={uploadedMedia[0].path} className="w-full h-full object-cover" muted playsInline />
                  ) : (
                    <img src={uploadedMedia[0].path} alt="preview" className="w-full h-full object-cover" />
                  )
                ) : (
                  <Image src="/icons/💸.png" alt="preview" width={48} height={48} />
                )}
              </div>

              <p
                className="line-clamp-4"
                style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#9A98AA", lineHeight: 1.6, whiteSpace: "pre-line" }}
              >
                <span style={{ color: "#f0eef8", fontWeight: 600 }}>saramitchell</span>{" "}
                {caption.slice(0, 120)}{caption.length > 120 ? "…" : ""}
              </p>

              {caption.match(/#\w+/g) && (
                <p className="mt-1.5" style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#7B2FFF" }}>
                  {caption.match(/#\w+/g)?.join(" ")}
                </p>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default withPageTitle("Create Post", CreatePost);
