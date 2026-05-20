"use client";

import { useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { useMediaTransferStore } from "@/lib/stores/mediaTransferStore";
import { useDraftPostStore } from "@/lib/stores/draftPostStore";
import { useDraftAIPostStore } from "@/lib/stores/draftAIPostStore";
import { usePostForm } from "@/lib/hooks/usePostForm";
import { useAIRewrite } from "@/lib/hooks/useAIRewrite";
import { getPostGroup } from "@/services/posts";
import PostComposer from "@/components/dashboard/PostComposer";
import PostPreview from "@/components/dashboard/PostPreview";
import EmojiPickerButton from "@/components/ui/EmojiPickerButton";
import { AIRewriteButton, AIRewritePanel } from "@/components/ui/AIRewritePanel";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { MAX_CAPTION_LENGTH } from "@/lib/validation/publishPost";
import Image from "next/image";
import toast from "react-hot-toast";
import type { MediaItem } from "@/types/media";

interface CreatePostProps {
  initialCaption: string;
}

function CreatePostForm({ initialCaption }: CreatePostProps) {
  const router = useRouter();
  const draft = useDraftPostStore();
  const editGroupId = draft.editGroupId;
  const accountEntries =
    draft.editSelectedAccounts.length > 0
      ? draft.editSelectedAccounts
      : draft.draftSelectedAccounts;
  const initialSelectedAccounts = useMemo(
    () =>
      accountEntries.length > 0
        ? accountEntries.reduce<Record<string, Set<string>>>(
            (acc, { platformId, accountId }) => {
              const set = acc[platformId] ?? new Set<string>();
              set.add(accountId);
              return { ...acc, [platformId]: set };
            },
            {},
          )
        : undefined,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const setPendingMedia = useMediaTransferStore((s) => s.setPendingMedia);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setPendingMedia([]);
  }, [setPendingMedia]);

  const {
    caption,
    selectedAccounts,
    accountScheduleSettings,
    uploadedMedia,
    setIsMediaUploading,
    isPublishing,
    mediaKey,
    validationErrors,
    isCaptionLimitReached,
    platforms,
    previewAccounts,
    toggleAccount,
    setAccountScheduleMode,
    setAccountScheduledAt,
    handlePublish,
    handleSaveDraft,
    handleTikTokPublish,
    handleCaptionChange,
    handleMediaChange,
    clearForm,
    isSavingDraft,
  } = usePostForm({
    initialCaption: draft.caption || initialCaption,
    initialMedia:
      draft.uploadedMedia.length > 0
        ? draft.uploadedMedia
        : useMediaTransferStore.getState().pendingMedia,
    editGroupId,
    initialSelectedAccounts,
    onSyncDraft: (c, m) => {
      draft.setCaption(c);
      draft.setUploadedMedia(m);
    },
    onSuccess: () => {
      const returnPath = draft.returnPath;
      draft.clearDraft();
      if (editGroupId) router.push(returnPath);
    },
    onDraftSaved: () => {
      const returnPath = draft.returnPath;
      draft.clearDraft();
      router.push(editGroupId ? returnPath : "/my-content");
    },
  });

  useEffect(() => {
    if (editGroupId) return;
    draft.setDraftSelectedAccounts(
      Object.entries(selectedAccounts).flatMap(([platformId, accountIds]) =>
        [...accountIds].map((accountId) => ({ platformId, accountId })),
      ),
    );
  }, [selectedAccounts, editGroupId]);

  const { isRewriting, suggestion: rewriteSuggestion, handleRewrite, clearSuggestion } = useAIRewrite(caption);

  return (
    <div
      className="p-3 sm:p-4 lg:p-6 min-h-full"
      style={{ background: "var(--color-dark2)" }}
    >
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">
        <div
          className="rounded-2xl border border-border overflow-visible"
          style={{ background: "var(--color-surface-800)" }}
        >
          <div
            className="flex items-center px-4 sm:px-5 py-4"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 600,
                fontSize: 14,
                color: "var(--color-off-white)",
              }}
            >
              {editGroupId ? "Edit Post" : "Compose Post"}
            </span>
          </div>

          <div className="p-4 sm:p-5 flex flex-col gap-5">
            <div
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-lg px-4 py-3.5 gap-3"
              style={{
                background:
                  "linear-gradient(92.46deg,rgba(0,212,200,0.08) 0%,rgba(123,47,255,0.1) 100%)",
                border: "1px solid #00D4C82E",
              }}
            >
              <div className="flex items-center gap-3">
                <Image
                  src="/icons/✍️.png"
                  alt="AI Post Writer"
                  width={22}
                  height={22}
                  className="shrink-0"
                />
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 600,
                      fontSize: 13,
                      color: "#00D4C8",
                    }}
                  >
                    AI Post Writer
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 11,
                      color: "var(--color-muted3)",
                    }}
                  >
                    Describe your idea — AI writes the full caption
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  if (caption.trim()) {
                    useDraftAIPostStore.getState().setIdea(caption.trim());
                    useDraftAIPostStore.getState().setAiCaption("");
                  }
                  useDraftAIPostStore
                    .getState()
                    .setUploadedMedia(uploadedMedia);
                  useDraftAIPostStore.getState().setSelectedAccounts(
                    Object.entries(selectedAccounts).flatMap(
                      ([platformId, accountIds]) =>
                        [...accountIds].map((accountId) => ({
                          platformId,
                          accountId,
                        })),
                    ),
                  );
                  router.push("/ai-post-writer");
                }}
                className="sm:shrink-0 flex items-center justify-center gap-1.5 px-4 py-2 rounded-[9px] text-white cursor-pointer transition-opacity hover:opacity-90 text-[12px] font-semibold"
                style={{
                  background:
                    "linear-gradient(106.06deg,#00D4C8 0%,#3B8BFF 100%)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                <span
                  style={{ color: "var(--color-dark)", fontSize: 11, fontWeight: 700 }}
                >
                  Generate →
                </span>
              </button>
            </div>

            <div
              className="rounded-lg p-4 transition-colors"
              style={{
                background: "var(--color-dark4)",
                border: validationErrors.caption
                  ? "1px solid #EF4444"
                  : "1px solid var(--color-border)",
              }}
            >
              <textarea
                ref={textareaRef}
                value={caption}
                onChange={(e) => handleCaptionChange(e.target.value)}
                rows={7}
                maxLength={MAX_CAPTION_LENGTH}
                placeholder="What do you want to share today? Write your caption here..."
                className="w-full bg-transparent outline-none resize-none placeholder:text-[var(--color-placeholder)]"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 14,
                  color: "var(--color-off-white)",
                  lineHeight: 1.7,
                }}
              />
            </div>
            {validationErrors.caption && (
              <p
                className="text-[12px]"
                style={{ color: "#F87171", fontFamily: "var(--font-sans)" }}
              >
                {validationErrors.caption}
              </p>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <EmojiPickerButton
                  textareaRef={textareaRef}
                  value={caption}
                  onChange={handleCaptionChange}
                />
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 11,
                    color: isCaptionLimitReached ? "#F59E0B" : "var(--color-muted)",
                  }}
                >
                  {caption.length} / {MAX_CAPTION_LENGTH.toLocaleString()}
                </span>
                <AIRewriteButton isRewriting={isRewriting} onClick={handleRewrite} />
              </div>
              <button
                onClick={() => {
                  clearForm();
                  draft.clearDraft();
                  clearSuggestion();
                }}
                className="px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-(--hover-subtle)"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: "var(--color-muted3)",
                  border: "1px solid var(--color-border)",
                }}
              >
                Clear
              </button>
            </div>

            <AIRewritePanel
              open={!!rewriteSuggestion}
              suggestion={rewriteSuggestion}
              onUse={(text) => { handleCaptionChange(text); clearSuggestion(); }}
              onDiscard={clearSuggestion}
            />

            {isCaptionLimitReached && !validationErrors.caption && (
              <p
                className="text-[12px] -mt-3"
                style={{ color: "#F59E0B", fontFamily: "var(--font-sans)" }}
              >
                Maximum 2200 characters reached.
              </p>
            )}

            <PostComposer
              platforms={platforms}
              selectedAccounts={selectedAccounts}
              accountScheduleSettings={accountScheduleSettings}
              onToggleAccount={toggleAccount}
              onAccountScheduleModeChange={setAccountScheduleMode}
              onAccountScheduledAtChange={setAccountScheduledAt}
              onMediaChange={handleMediaChange}
              onUploadStateChange={setIsMediaUploading}
              onPublish={handlePublish}
              onTikTokPublish={handleTikTokPublish}
              onSaveDraft={draft.editPostIsLive ? undefined : handleSaveDraft}
              isSavingDraft={isSavingDraft}
              uploadedMedia={uploadedMedia}
              isPublishing={isPublishing}
              isEditMode={!!editGroupId}
              mediaKey={mediaKey}
              initialMedia={
                uploadedMedia.length > 0 ? uploadedMedia : undefined
              }
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <PostPreview
            caption={caption}
            uploadedMedia={uploadedMedia}
            previewAccounts={previewAccounts}
          />
        </div>
      </div>
    </div>
  );
}

const CreatePost = ({ initialCaption }: CreatePostProps) => {
  const router = useRouter();
  const draft = useDraftPostStore();
  const editGroupId = draft.editGroupId;
  const needsFetch =
    !!editGroupId &&
    !draft.caption &&
    draft.uploadedMedia.length === 0 &&
    draft.editSelectedAccounts.length === 0;


  useEffect(() => {
    if (!needsFetch || !editGroupId) return;
    let cancelled = false;

    getPostGroup(editGroupId)
      .then((data) => {
        if (cancelled) return;
        const firstPost = data.posts[0];
        if (!firstPost) {
          router.push(useDraftPostStore.getState().returnPath);
          return;
        }
        const media: MediaItem[] = (firstPost.image ?? []).map((img) => ({
          id: img.id,
          path: img.url || img.path,
          alt: img.alt ?? "",
          thumbnail: img.thumbnail ?? "",
          thumbnailTimestamp: 0,
          type: (img.type === "video"
            ? "video"
            : img.type === "document"
              ? "document"
              : "image") as MediaItem["type"],
        }));
        useDraftPostStore.getState().setCaption(firstPost.content);
        useDraftPostStore.getState().setUploadedMedia(media);
        useDraftPostStore.getState().setEditSelectedAccounts(
          data.posts.map((p) => ({
            platformId: p.integration.providerIdentifier,
            accountId: p.integration.id,
          })),
        );
      })
      .catch(() => {
        if (cancelled) return;
        toast.error("Failed to load post for editing.");
        router.push(useDraftPostStore.getState().returnPath);
      });

    return () => {
      cancelled = true;
    };
  }, [editGroupId]);

  if (needsFetch) {
    return (
      <div
        className="min-h-full flex items-center justify-center"
        style={{ background: "var(--color-dark2)" }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 border-2 border-[#7B2FFF] border-t-transparent rounded-full animate-spin" />
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "var(--color-muted3)",
            }}
          >
            Loading post…
          </p>
        </div>
      </div>
    );
  }

  return <CreatePostForm initialCaption={initialCaption} />;
};

export default withPageTitle(
  "Create Post",
  CreatePost,
  "Write & generate your post",
);
