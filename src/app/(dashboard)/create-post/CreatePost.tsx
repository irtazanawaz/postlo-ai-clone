"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import PostComposer, { type ScheduleMode } from "@/components/dashboard/PostComposer";
import PostPreview from "@/components/dashboard/PostPreview";
import PinterestBoardDialog from "@/components/dashboard/PinterestBoardDialog";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { createPost, ApiError, type MediaItem, type PinterestBoard } from "@/lib/api";
import { usePostPreview } from "@/lib/hooks/usePostPreview";
import Image from "next/image";

interface CreatePostProps {
  initialCaption: string;
}

const CreatePost = ({ initialCaption }: CreatePostProps) => {
  const router = useRouter();
  const [caption, setCaption] = useState(initialCaption);
  const [selectedAccounts, setSelectedAccounts] = useState<Record<string, Set<string>>>({});
  const [scheduleMode, setScheduleMode] = useState<ScheduleMode>("now");
  const [scheduledAt, setScheduledAt] = useState("");
  const [uploadedMedia, setUploadedMedia] = useState<MediaItem[]>([]);
  const [isMediaUploading, setIsMediaUploading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [mediaKey, setMediaKey] = useState(0);

  const { platforms, firstUsername, extraCount } = usePostPreview(selectedAccounts);

  const [selectedBoards, setSelectedBoards] = useState<Record<string, string>>({});
  const [pendingBoardAccountId, setPendingBoardAccountId] = useState<string | null>(null);

  const pinterestAccountIds = useMemo(() =>
    Object.entries(selectedAccounts)
      .filter(([pid]) => pid.toLowerCase().includes("pinterest"))
      .flatMap(([, set]) => [...set]),
    [selectedAccounts],
  );

  const toggleAccount = (platformId: string, accountId: string) => {
    const isAdding = !(selectedAccounts[platformId]?.has(accountId) ?? false);

    setSelectedAccounts(prev => {
      const current = new Set(prev[platformId] ?? []);
      current.has(accountId) ? current.delete(accountId) : current.add(accountId);
      return { ...prev, [platformId]: current };
    });

    if (isAdding && platformId.toLowerCase().includes("pinterest")) {
      setPendingBoardAccountId(accountId);
    } else if (!isAdding) {
      setSelectedBoards(prev => { const next = { ...prev }; delete next[accountId]; return next; });
    }
  };

  const handleBoardConfirm = (board: PinterestBoard) => {
    if (pendingBoardAccountId) {
      setSelectedBoards(prev => ({ ...prev, [pendingBoardAccountId]: board.id }));
    }
    setPendingBoardAccountId(null);
  };

  const handleBoardCancel = () => {
    if (pendingBoardAccountId) {
      setSelectedAccounts(prev => {
        const next = { ...prev };
        for (const [pid, set] of Object.entries(next)) {
          if (set.has(pendingBoardAccountId)) {
            const updated = new Set(set);
            updated.delete(pendingBoardAccountId);
            next[pid] = updated;
            break;
          }
        }
        return next;
      });
    }
    setPendingBoardAccountId(null);
  };

  const buildSettings = (platformId: string, accountId: string) => {
    const pid = platformId.toLowerCase();
    if (pid.includes("youtube")) {
      const firstLine = caption.replace(/<[^>]+>/g, "").split("\n").map(l => l.trim()).find(l => l.length > 0) ?? "";
      const title = firstLine.slice(0, 100) || "My Video";
      return { title, type: "public" as const };
    }
    if (pid.includes("pinterest")) {
      return { post_type: "post" as const, who_can_reply_post: "everyone" as const, board: selectedBoards[accountId] };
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
    const missingBoard = pinterestAccountIds.find(id => !selectedBoards[id]);
    if (missingBoard) {
      toast.error("Please select a Pinterest board before publishing.");
      return;
    }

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
      setScheduleMode("best");
      setScheduledAt("");
      setMediaKey(k => k + 1);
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
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>
              Compose Post
            </span>
          </div>

          <div className="p-5 flex flex-col gap-5">
            <div className="flex items-center justify-between rounded-lg px-4 py-3.5 gap-3"
              style={{ background: "linear-gradient(92.46deg,rgba(0,212,200,0.08) 0%,rgba(123,47,255,0.1) 100%)", border: "1px solid #00D4C82E" }}>
              <div className="flex items-center gap-4">
                <Image src="/icons/✍️.png" alt="AI Post Writer" width={22} height={22} />
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#00D4C8" }}>AI Post Writer</p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>Describe your idea — AI writes the full caption</p>
                </div>
              </div>
              <button onClick={() => router.push("/ai-post-writer")}
                className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-[9px] text-white cursor-pointer transition-opacity hover:opacity-90 text-[12px] font-semibold"
                style={{ background: "linear-gradient(106.06deg,#00D4C8 0%,#3B8BFF 100%)", fontFamily: "var(--font-sans)" }}>
                <span style={{ color: "#0A0A0F", fontSize: 11, fontWeight: 700 }}>Generate →</span>
              </button>
            </div>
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
                onClick={() => { setCaption(""); setUploadedMedia([]); setMediaKey(k => k + 1); }}
                className="px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-white/5"
                style={{ fontFamily: "var(--font-sans)", color: "#8A88A0", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                Clear
              </button>
            </div>

            <PostComposer
              platforms={platforms}
              selectedAccounts={selectedAccounts}
              onToggleAccount={toggleAccount}
              scheduleMode={scheduleMode}
              onScheduleModeChange={setScheduleMode}
              onScheduledAtChange={setScheduledAt}
              onMediaChange={setUploadedMedia}
              onUploadStateChange={setIsMediaUploading}
              onPublish={handlePublish}
              isPublishing={isPublishing}
              mediaKey={mediaKey}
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

      <PinterestBoardDialog
        open={pendingBoardAccountId !== null}
        integrationId={pendingBoardAccountId ?? ""}
        onConfirm={handleBoardConfirm}
        onCancel={handleBoardCancel}
      />
    </div>
  );
};

export default withPageTitle("Create Post", CreatePost);
