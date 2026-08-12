"use client";

import { useEffect, useMemo, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMediaTransferStore } from "@/lib/stores/mediaTransferStore";
import { useDraftPostStore } from "@/lib/stores/draftPostStore";
import { useDraftAIPostStore } from "@/lib/stores/draftAIPostStore";
import { usePostForm } from "@/lib/hooks/usePostForm";
import { useAIRewrite } from "@/lib/hooks/useAIRewrite";
import { getPostGroup } from "@/services/posts";
import PostComposer from "@/components/dashboard/PostComposer";
import PostPreview from "@/components/dashboard/PostPreview";
import EmojiPickerButton from "@/components/ui/EmojiPickerButton";
import {
  AIRewriteButton,
  AIRewritePanel,
} from "@/components/ui/AIRewritePanel";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { MAX_CAPTION_LENGTH } from "@/lib/validation/publishPost";
import toast from "react-hot-toast";
import type { MediaItem } from "@/types/media";
import { FaPenToSquare } from "react-icons/fa6";

interface CreatePostProps {
  initialCaption: string;
}

function CreatePostForm({ initialCaption }: CreatePostProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const draft = useDraftPostStore();

  const initialScheduledAt = useMemo(() => {
    const dateParam = searchParams.get("date");
    if (!dateParam || draft.editGroupId) return undefined;
    const [y, m, d] = dateParam.split("-").map(Number);
    if (!y || !m || !d) return undefined;
    const dt = new Date(y, m - 1, d, 12, 0, 0);
    return isNaN(dt.getTime()) ? undefined : dt.toISOString();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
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
  const lockedAccountIds = useMemo(
    () => new Set(draft.groupLockedAccountIds.map((e) => e.accountId)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const setPendingMedia = useMediaTransferStore((s) => s.setPendingMedia);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setPendingMedia([]);
  }, [setPendingMedia]);

  const accountStates = useMemo(() => {
    const states: Record<string, string> = {};
    draft.editSelectedAccounts.forEach((account) => {
      if (account.postState) {
        states[account.accountId] = account.postState;
      }
    });
    return states;
  }, [draft.editSelectedAccounts]);

  const accountDates = useMemo(() => {
    const dates: Record<string, string> = {};
    draft.editSelectedAccounts.forEach((account) => {
      if (account.publishDate) {
        dates[account.accountId] = account.publishDate;
      }
    });
    return dates;
  }, [draft.editSelectedAccounts]);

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
    isEditingDraft: !!editGroupId && !draft.editPostIsLive,
    initialSelectedAccounts,
    accountStates,
    accountDates,
    initialScheduledAt,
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

  const {
    isRewriting,
    suggestion: rewriteSuggestion,
    handleRewrite,
    clearSuggestion,
  } = useAIRewrite(caption);

  return (
    <div className="p-3 sm:p-4 lg:p-6 min-h-full bg-dark2">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">
        <div className="rounded-2xl border border-border overflow-visible bg-surface-800">
          <div className="flex items-center px-4 sm:px-5 py-4 border-b border-border">
            <span className="font-sans font-semibold text-sm text-off-white">
              {editGroupId ? "Edit Post" : "Compose Post"}
            </span>
          </div>

          <div className="p-4 sm:p-5 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-lg px-4 py-3.5 gap-3 bg-ai-banner-bg border border-ai-banner-border">
              <div className="flex items-center gap-3">
                <FaPenToSquare
                  size={22}
                  className="shrink-0 text-ai-banner-accent"
                />
                <div>
                  <p className="font-sans font-semibold text-[13px] text-ai-banner-accent">
                    AI Post Writer
                  </p>
                  <p className="font-sans text-[11px] text-muted3">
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
                  const dateParam = searchParams.get("date");
                  router.push(dateParam ? `/ai-post-writer?date=${dateParam}` : "/ai-post-writer");
                }}
                className="sm:shrink-0 flex items-center justify-center gap-1.5 px-4 py-2 rounded-[9px] text-on-primary cursor-pointer transition-opacity hover:opacity-90 text-[12px] font-semibold bg-ai-banner-btn font-sans"
              >
                <span className="text-on-primary text-[11px] font-bold">
                  Generate →
                </span>
              </button>
            </div>

            <div
              className={`rounded-lg overflow-hidden transition-colors bg-dark4 border ${validationErrors.caption ? "border-[#EF4444]" : "border-border"}`}
            >
              <textarea
                ref={textareaRef}
                value={caption}
                onChange={(e) => handleCaptionChange(e.target.value)}
                rows={7}
                maxLength={MAX_CAPTION_LENGTH}
                placeholder="What do you want to share today? Write your caption here..."
                className="w-full bg-transparent outline-none resize-none placeholder:text-placeholder font-sans text-sm text-off-white leading-[1.7] p-4"
              />
              <div className="flex items-center gap-2 px-3 py-2 border-t border-border">
                <EmojiPickerButton
                  textareaRef={textareaRef}
                  value={caption}
                  onChange={handleCaptionChange}
                />
                <AIRewriteButton
                  isRewriting={isRewriting}
                  onClick={handleRewrite}
                />
              </div>
            </div>
            {validationErrors.caption && (
              <p className="text-[12px] text-[#F87171] font-sans">
                {validationErrors.caption}
              </p>
            )}

            <div className="flex items-center justify-between">
              <span
                className={`font-sans text-[11px] ${isCaptionLimitReached ? "text-[#F59E0B]" : "text-muted"}`}
              >
                {caption.length} / {MAX_CAPTION_LENGTH.toLocaleString()}
              </span>
              <button
                onClick={() => {
                  clearForm();
                  draft.clearDraft();
                  clearSuggestion();
                }}
                className="px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-(--hover-subtle) font-sans text-muted3 border border-border"
              >
                Clear
              </button>
            </div>

            <AIRewritePanel
              open={!!rewriteSuggestion}
              suggestion={rewriteSuggestion}
              onUse={(text) => {
                handleCaptionChange(text);
                clearSuggestion();
              }}
              onDiscard={clearSuggestion}
            />

            {isCaptionLimitReached && !validationErrors.caption && (
              <p className="text-[12px] -mt-3 text-[#F59E0B] font-sans">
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
              onSaveDraft={draft.editPostIsLive ? undefined : handleSaveDraft}
              isSavingDraft={isSavingDraft}
              uploadedMedia={uploadedMedia}
              isPublishing={isPublishing}
              isEditMode={!!editGroupId}
              isDraftEdit={!!editGroupId && !draft.editPostIsLive}
              mediaKey={mediaKey}
              initialMedia={
                uploadedMedia.length > 0 ? uploadedMedia : undefined
              }
              lockedAccountIds={lockedAccountIds}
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
  const needsFetch = !!editGroupId && draft.editSelectedAccounts.length === 0;

  useEffect(() => {
    if (!needsFetch || !editGroupId) return;
    let cancelled = false;

    getPostGroup(editGroupId)
      .then((data) => {
        if (cancelled) return;
        const { editPostIds } = useDraftPostStore.getState();
        const posts =
          editPostIds.length > 0
            ? data.posts.filter((p) => editPostIds.includes(p.id))
            : data.posts;

        const lockedPosts =
          editPostIds.length > 0
            ? data.posts.filter((p) => !editPostIds.includes(p.id))
            : [];
        useDraftPostStore.getState().setGroupLockedAccountIds(
          lockedPosts.map((p) => ({
            platformId: p.integration.providerIdentifier,
            accountId: p.integration.id,
          })),
        );
        const firstPost = posts[0];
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
          posts.map((p) => ({
            platformId: p.integration.providerIdentifier,
            accountId: p.integration.id,
            postState: p.state,
            publishDate: p.publishDate,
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
      <div className="min-h-full flex items-center justify-center bg-dark2">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="font-sans text-[13px] text-muted3">Loading post…</p>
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
