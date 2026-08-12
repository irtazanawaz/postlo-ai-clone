"use client";

import { useRef, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDraftAIPostStore } from "@/lib/stores/draftAIPostStore";
import { useDraftPostStore } from "@/lib/stores/draftPostStore";
import { usePostForm } from "@/lib/hooks/usePostForm";
import { useAIWriter } from "@/lib/hooks/useAIWriter";
import { useAIRewrite } from "@/lib/hooks/useAIRewrite";
import { RefreshCw, X, ImagePlus, Loader, Sparkles } from "lucide-react";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import PostComposer from "@/components/dashboard/PostComposer";
import PostPreview from "@/components/dashboard/PostPreview";
import EmojiPickerButton from "@/components/ui/EmojiPickerButton";
import { AIRewriteButton, AIRewritePanel } from "@/components/ui/AIRewritePanel";
import { MAX_CAPTION_LENGTH } from "@/lib/validation/publishPost";
import Image from "next/image";

const TONES = [
  { label: "Excited", value: "excited" },
  { label: "Pro", value: "pro" },
  { label: "Casual", value: "casual" },
  { label: "Funny", value: "funny" },
  { label: "Inspire", value: "inspire" },
] as const;

const FORMATS = [
  { label: "Short Post", value: "one_short" },
  { label: "Long Post", value: "one_long" },
] as const;

const AIPostWriter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const draft = useDraftAIPostStore();
  const postDraft = useDraftPostStore();
  const editGroupId = postDraft.editGroupId;

  const initialScheduledAt = useMemo(() => {
    const dateParam = searchParams.get("date");
    if (!dateParam || editGroupId) return undefined;
    const [y, m, d] = dateParam.split("-").map(Number);
    if (!y || !m || !d) return undefined;
    const dt = new Date(y, m - 1, d, 12, 0, 0);
    return isNaN(dt.getTime()) ? undefined : dt.toISOString();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const isEditingDraft = !!editGroupId && !postDraft.editPostIsLive;
  const captionRef = useRef<HTMLTextAreaElement>(null);

  const initialSelectedAccounts = useMemo(
    () =>
      draft.selectedAccounts.length > 0
        ? draft.selectedAccounts.reduce<Record<string, Set<string>>>(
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
    () => new Set(postDraft.groupLockedAccountIds.map((e) => e.accountId)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const accountStates = useMemo(() => {
    const states: Record<string, string> = {};
    postDraft.editSelectedAccounts.forEach((account) => {
      if (account.postState) states[account.accountId] = account.postState;
    });
    return states;
  }, [postDraft.editSelectedAccounts]);

  const accountDates = useMemo(() => {
    const dates: Record<string, string> = {};
    postDraft.editSelectedAccounts.forEach((account) => {
      if (account.publishDate) dates[account.accountId] = account.publishDate;
    });
    return dates;
  }, [postDraft.editSelectedAccounts]);

  const {
    idea,
    setIdea,
    tone,
    setTone,
    format,
    setFormat,
    aiCaption,
    generating,
    contextImages,
    hoveredImageIndex,
    setHoveredImageIndex,
    imageUploading,
    fileInputRef,
    MAX_CONTEXT_IMAGES,
    removeContextImage,
    handleImageUpload,
    handleGenerate,
    clearAI,
  } = useAIWriter();

  const {
    caption,
    uploadedMedia,
    selectedAccounts,
    accountScheduleSettings,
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
    initialCaption: draft.caption,
    initialMedia: draft.uploadedMedia,
    editGroupId,
    isEditingDraft,
    initialSelectedAccounts,
    accountStates,
    accountDates,
    initialScheduledAt,
    onSyncDraft: (c, m) => {
      draft.setCaption(c);
      draft.setUploadedMedia(m);
    },
    onSuccess: () => {
      clearAI();
      draft.clearDraft();
      if (editGroupId) {
        const returnPath = postDraft.returnPath;
        postDraft.clearDraft();
        router.push(returnPath);
      }
    },
    onDraftSaved: () => {
      clearAI();
      draft.clearDraft();
      const returnPath = postDraft.returnPath;
      postDraft.clearDraft();
      router.push(editGroupId ? returnPath : "/my-content");
    },
  });

  useEffect(() => {
    draft.setSelectedAccounts(
      Object.entries(selectedAccounts).flatMap(([platformId, accountIds]) =>
        [...(accountIds as Set<string>)].map((accountId) => ({
          platformId,
          accountId,
        })),
      ),
    );
  }, [selectedAccounts]);

  const { isRewriting, suggestion: rewriteSuggestion, handleRewrite, clearSuggestion } = useAIRewrite(caption);

  const handleUseCaption = () => {
    handleCaptionChange(aiCaption);
  };

  return (
    <div className="p-4 lg:p-6 min-h-full" style={{ background: "var(--color-dark2)" }}>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">
        <div
          className="rounded-2xl border border-border overflow-visible order-2 xl:order-0 xl:col-start-1 xl:row-start-1 xl:row-span-2"
          style={{ background: "var(--color-surface-800)" }}
        >
          <div
            className="flex items-center justify-between px-5 py-4"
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
            <span
              className="flex items-center gap-1.5 rounded-full text-[11px] font-semibold"
              style={{
                background:
                  "linear-gradient(98.59deg,rgba(0,212,200,0.15) 0%,color-mix(in srgb,var(--color-primary) 10%,transparent) 100%)",
                border: "1px solid rgba(0,212,200,0.25)",
                padding: "3px 8px 2px",
                color: "#00D4C8",
              }}
            >
              ✨ AI Assist Active
            </span>
          </div>

          <div className="p-5 flex flex-col gap-5">
            <div
              className="rounded-lg overflow-hidden transition-colors"
              style={{
                background: "var(--color-dark4)",
                border: validationErrors.caption
                  ? "1px solid #EF4444"
                  : "1px solid var(--color-border)",
              }}
            >
              <textarea
                ref={captionRef}
                placeholder="What do you want to share today? Write your caption here..."
                value={caption}
                onChange={(e) => handleCaptionChange(e.target.value)}
                rows={7}
                maxLength={MAX_CAPTION_LENGTH}
                className="w-full bg-transparent outline-none resize-none placeholder:text-[var(--color-placeholder)]"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 14,
                  color: "var(--color-off-white)",
                  lineHeight: 1.7,
                  padding: "16px",
                }}
              />
              <div
                className="flex items-center gap-2 px-3 py-2"
                style={{ borderTop: "1px solid var(--color-border)" }}
              >
                <EmojiPickerButton
                  textareaRef={captionRef}
                  value={caption}
                  onChange={handleCaptionChange}
                />
                <AIRewriteButton isRewriting={isRewriting} onClick={handleRewrite} />
              </div>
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
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 11,
                  color: isCaptionLimitReached ? "#F59E0B" : "var(--color-muted)",
                }}
              >
                {caption.length} / {MAX_CAPTION_LENGTH.toLocaleString()}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    clearForm();
                    clearAI();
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
                <button
                  onClick={handleGenerate}
                  disabled={generating}
                  className="accent-ghost-btn flex items-center gap-1.5 px-3 py-1 rounded-md text-[12px] cursor-pointer hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: "var(--color-primary-soft)",
                    border: "1px solid color-mix(in srgb,var(--color-primary) 25%,transparent)",
                    background: "color-mix(in srgb,var(--color-primary) 20%,transparent)",
                  }}
                >
                  <RefreshCw size={11} /> Regen
                </button>
              </div>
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
               onSaveDraft={postDraft.editPostIsLive ? undefined : handleSaveDraft}
              isSavingDraft={isSavingDraft}
              uploadedMedia={uploadedMedia}
              isPublishing={isPublishing}
              isEditMode={!!editGroupId}
              isDraftEdit={isEditingDraft}
              mediaKey={mediaKey}
              initialMedia={
                uploadedMedia.length > 0 ? uploadedMedia : undefined
              }
              lockedAccountIds={lockedAccountIds}
            />
          </div>
        </div>

        <div
          className="rounded-2xl border border-border overflow-hidden order-first xl:order-0 xl:col-start-2 xl:row-start-1"
          style={{ background: "var(--color-surface-800)" }}
        >
            <div className="flex items-center justify-start gap-3 px-4 py-3.5">
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: 13,
                  color: "var(--color-off-white)",
                }}
              >
                ✍️ AI Post Writer
              </span>
              <span
                className="text-[10px] font-bold px-2 py-1 rounded-full"
                style={{
                  background: "rgba(34,212,200,0.12)",
                  color: "#22D4C8",
                  border: "1px solid rgba(34,212,200,0.2)",
                }}
              >
                GPT-4
              </span>
            </div>
            <div className="px-4 flex flex-col gap-3">
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 11,
                  color: "var(--color-muted3)",
                }}
              >
                Describe your content idea below
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageUpload}
              />
              <div
                className="w-full rounded-[10px] px-3 py-2.5 flex flex-col gap-2.5"
                style={{ background: "var(--color-dark4)", border: "1px solid var(--color-border)" }}
              >
                <textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  rows={3}
                  placeholder={
                    contextImages.length > 0 &&
                    contextImages.some((img) => img.thumbnail || img.path)
                      ? "Ask AI about these images or describe your content idea..."
                      : "e.g. Launching my personal finance course for Gen Z — excited, relatable, with a CTA"
                  }
                  className="w-full outline-none resize-none bg-transparent placeholder:text-[var(--color-placeholder)]"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 12,
                    color: "var(--color-off-white)",
                    lineHeight: 1.6,
                  }}
                />
                <div className="flex items-center gap-2">
                  {contextImages.length < MAX_CONTEXT_IMAGES && (
                    <button
                      type="button"
                      disabled={imageUploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 -ml-1.5 rounded-md shrink-0 cursor-pointer transition-opacity hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{
                        background: "var(--color-surface-800)",
                        border: "1px solid var(--color-input-border)",
                      }}
                    >
                      {imageUploading ? (
                        <Loader
                          size={11}
                          color="var(--color-muted3)"
                          className="animate-spin"
                        />
                      ) : (
                        <ImagePlus size={14} color="var(--color-muted3)" />
                      )}
                    </button>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {contextImages
                      .filter((img) => img.thumbnail || img.path)
                      .map((img, index) => (
                        <div
                          key={`${img.id}-${index}`}
                          className="relative rounded-md overflow-hidden shrink-0"
                          style={{
                            width: 46,
                            height: 46,
                            border: "1px solid var(--color-border2)",
                          }}
                          onMouseEnter={() => setHoveredImageIndex(index)}
                          onMouseLeave={() => setHoveredImageIndex(null)}
                        >
                          <Image
                            src={img.thumbnail || img.path}
                            alt={img.alt || "Context image"}
                            fill
                            sizes="46px"
                            className="object-cover"
                            unoptimized
                          />
                          {hoveredImageIndex === index && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                removeContextImage(index);
                              }}
                              className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-5 rounded-full flex items-center justify-center cursor-pointer"
                              style={{ background: "rgba(220,50,50,0.9)" }}
                            >
                              <X size={12} color="white" />
                            </button>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TONES.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setTone(t.value)}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-all"
                    style={{
                      background: tone === t.value ? "var(--color-primary)" : "transparent",
                      border: `1px solid ${tone === t.value ? "var(--color-primary)" : "var(--color-border)"}`,
                      color: tone === t.value ? "var(--color-on-primary)" : "var(--color-muted3)",
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {FORMATS.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setFormat(f.value)}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-all"
                    style={{
                      background:
                        format === f.value ? "var(--color-primary)" : "transparent",
                      border: `1px solid ${format === f.value ? "var(--color-primary)" : "var(--color-border)"}`,
                      color: format === f.value ? "var(--color-on-primary)" : "var(--color-muted3)",
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="w-full py-2.5 rounded-[10px] text-on-primary font-semibold text-[13px] cursor-pointer transition-opacity hover:opacity-90 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: "var(--color-generate-btn)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                <Sparkles className="size-4" /> {generating ? "Generating…" : "Generate Post"}
              </button>
              <div
                className="rounded-[10px] p-3 min-h-20 flex items-center justify-center"
                style={{ background: "var(--color-dark4)", border: "1px solid var(--color-border)" }}
              >
                {!generating && !aiCaption && (
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 12,
                      color: "var(--color-placeholder)",
                      textAlign: "center",
                    }}
                  >
                    Your generated caption will appear here
                  </p>
                )}
                {generating && !aiCaption && (
                  <div className="flex gap-1">
                    {["#00D4C8", "#7B6FFF", "var(--color-primary)"].map((color, i) => (
                      <div
                        key={i}
                        className="rounded-full"
                        style={{
                          width: 4,
                          height: 4,
                          background: color,
                          animation: `dot-pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                        }}
                      />
                    ))}
                    <style>{`@keyframes dot-pulse { 0%,80%,100%{opacity:.3;transform:scale(.8)} 40%{opacity:1;transform:scale(1.2)} }`}</style>
                  </div>
                )}
                {aiCaption && (
                  <p
                    className="w-full max-h-58 overflow-y-auto"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 12,
                      color: "var(--color-off-white)",
                      lineHeight: 1.65,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {aiCaption}
                  </p>
                )}
              </div>
              <button
                onClick={handleUseCaption}
                disabled={generating || !aiCaption}
                className="w-full py-2 mb-5 rounded-[10px] text-[12px] font-semibold cursor-pointer transition-all hover:opacity-90 flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: "color-mix(in srgb,var(--color-primary) 15%,transparent)",
                  border: "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
                  color: "var(--color-primary-soft)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                ↑ Use this post
              </button>
            </div>
          </div>

        <div className="order-last xl:order-0 xl:col-start-2 xl:row-start-2">
          <PostPreview
            caption={caption}
            uploadedMedia={uploadedMedia}
            previewAccounts={previewAccounts}
          />
        </div>
      </div>
    </div>
  );
};

export default withPageTitle(
  "AI Post Writer",
  AIPostWriter,
  "Generate posts with AI assistance",
);
