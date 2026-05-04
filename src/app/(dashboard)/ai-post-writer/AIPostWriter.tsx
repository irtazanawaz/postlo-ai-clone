"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useDraftAIPostStore } from "@/lib/stores/draftAIPostStore";
import { useMediaTransferStore } from "@/lib/stores/mediaTransferStore";
import { usePostForm } from "@/lib/hooks/usePostForm";
import { RefreshCw, X, ImagePlus, Loader } from "lucide-react";
import toast from "react-hot-toast";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import PostComposer from "@/components/dashboard/PostComposer";
import PostPreview from "@/components/dashboard/PostPreview";
import EmojiPickerButton from "@/components/ui/EmojiPickerButton";
import { generateAICaption, uploadImage, ApiError, type PostFormat, type PostTone } from "@/lib/api";
import { MAX_CAPTION_LENGTH } from "@/lib/validation/publishPost";
import Image from "next/image";

const TONES: { label: string; value: PostTone }[] = [
  { label: "Excited", value: "excited" },
  { label: "Pro", value: "pro" },
  { label: "Casual", value: "casual" },
  { label: "Funny", value: "funny" },
  { label: "Inspire", value: "inspire" },
];

const FORMATS: { label: string; value: PostFormat }[] = [
  { label: "Short Post", value: "one_short" },
  { label: "Long Post", value: "one_long" },
];

const AIPostWriter = () => {
  const searchParams = useSearchParams();
  const draft = useDraftAIPostStore();
  const incomingPrompt = searchParams.get("prompt");

  const [idea, setIdea] = useState(incomingPrompt ?? draft.idea);
  const [tone, setTone] = useState<PostTone>(draft.tone);
  const [format, setFormat] = useState<PostFormat>(draft.format);
  const [aiCaption, setAiCaption] = useState(incomingPrompt ? "" : draft.aiCaption);
  const [generating, setGenerating] = useState(false);
  const [contextImages, setContextImages] = useState<typeof draft.uploadedMedia>([]);
  const [hoveredImageIndex, setHoveredImageIndex] = useState<number | null>(null);
  const [imageUploading, setImageUploading] = useState(false);
  const captionRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MAX_CONTEXT_IMAGES = 3;

  useEffect(() => {
    const transferred = useMediaTransferStore.getState().consumePendingMedia();
    if (transferred.length > 0) {
      setContextImages(transferred);
    }
  }, []);

  const removeContextImage = (index: number) => {
    setContextImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (fileInputRef.current) fileInputRef.current.value = "";
    const toUpload = files.slice(0, MAX_CONTEXT_IMAGES - contextImages.length);
    if (!toUpload.length) return;
    setImageUploading(true);
    try {
      const uploaded = await Promise.all(toUpload.map((f) => uploadImage(f)));
      setContextImages((prev) => [...prev, ...uploaded].slice(0, MAX_CONTEXT_IMAGES));
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "";
      toast.error(msg || "Failed to upload image. Please try again.");
    } finally {
      setImageUploading(false);
    }
  };


  const {
    caption, uploadedMedia, selectedAccounts,
    accountScheduleSettings,
    setIsMediaUploading,
    isPublishing, mediaKey, validationErrors,
    isCaptionLimitReached,
    platforms, firstUsername, extraCount,
    toggleAccount, setAccountScheduleMode, setAccountScheduledAt, handlePublish, handleCaptionChange, handleMediaChange, clearForm,
  } = usePostForm({
    initialCaption: draft.caption,
    initialMedia: draft.uploadedMedia,
    onSyncDraft: (c, m) => {
      draft.setCaption(c);
      draft.setUploadedMedia(m);
    },
    onSuccess: () => {
      setAiCaption("");
      setIdea("");
      draft.clearDraft();
    },
  });

  // Sync AI-specific fields to draft store
  useEffect(() => { draft.setIdea(idea); }, [idea]);
  useEffect(() => { draft.setTone(tone); }, [tone]);
  useEffect(() => { draft.setFormat(format); }, [format]);
  useEffect(() => { draft.setAiCaption(aiCaption); }, [aiCaption]);

  const handleGenerate = async () => {
    if (idea.trim().length < 10) { toast.error("Please describe your idea in at least 10 characters"); return; }
    setGenerating(true);
    setAiCaption("");
    try {
      const validImages = contextImages.filter(img => img.path);
      const research = validImages.length > 0
        ? `${idea.trim()}\n\nContext images:\n${validImages.map(img => img.path).join("\n")}`
        : idea.trim();
      const generated = await generateAICaption({ research, tone, format, isPicture: validImages.length > 0 });
      setAiCaption(generated);
      toast.success("Caption generated!");
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "";
      toast.error(msg || "Generation failed. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const handleUseCaption = () => { handleCaptionChange(aiCaption); toast.success("Caption applied!"); };

  return (
    <div className="p-4 lg:p-6 min-h-full" style={{ background: "#12121a" }}>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">

        <div className="rounded-2xl border border-border overflow-visible" style={{ background: "#1E1E2E" }}>
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>Compose Post</span>
            <span className="flex items-center gap-1.5 rounded-full text-[11px] font-semibold"
              style={{ background: "linear-gradient(98.59deg,rgba(0,212,200,0.15) 0%,rgba(123,47,255,0.1) 100%)", border: "1px solid rgba(0,212,200,0.25)", padding: "3px 8px 2px", color: "#00D4C8" }}>
              ✨ AI Assist Active
            </span>
          </div>

          <div className="p-5 flex flex-col gap-5">
            <div
              className="rounded-lg p-4 transition-colors"
              style={{
                background: "#232330",
                border: validationErrors.caption ? "1px solid #EF4444" : "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <textarea
                ref={captionRef}
                placeholder="What do you want to share today? Write your caption here..."
                value={caption}
                onChange={e => handleCaptionChange(e.target.value)}
                rows={7}
                maxLength={MAX_CAPTION_LENGTH}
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
              <div className="flex items-center gap-3">
                <EmojiPickerButton textareaRef={captionRef} value={caption} onChange={handleCaptionChange} />
                <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: isCaptionLimitReached ? "#F59E0B" : "#6B6880" }}>
                  {caption.length} / {MAX_CAPTION_LENGTH.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { clearForm(); setAiCaption(""); setIdea(""); draft.clearDraft(); }}
                  className="px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-white/5"
                  style={{ fontFamily: "var(--font-sans)", color: "#8A88A0", border: "1px solid rgba(255,255,255,0.07)" }}>
                  Clear
                </button>
                <button onClick={handleGenerate} disabled={generating}
                  className="flex items-center bg-[#7B2FFF33] gap-1.5 px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-[#7B2FFF55] disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: "var(--font-sans)", color: "#B78FFF", border: "1px solid #7B2FFF40" }}>
                  <RefreshCw size={11} /> Regen
                </button>
              </div>
            </div>
            {isCaptionLimitReached && !validationErrors.caption && (
              <p className="text-[12px] -mt-3" style={{ color: "#F59E0B", fontFamily: "var(--font-sans)" }}>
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
              isPublishing={isPublishing}
              mediaKey={mediaKey}
              initialMedia={uploadedMedia.length > 0 ? uploadedMedia : undefined}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-border overflow-hidden" style={{ background: "#1E1E2E" }}>
            <div className="flex items-center justify-start gap-3 px-4 py-3.5">
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#f0eef8" }}>✍️ AI Post Writer</span>
              <span className="text-[10px] font-bold px-2 py-1 rounded-full"
                style={{ background: "rgba(34,212,200,0.12)", color: "#22D4C8", border: "1px solid rgba(34,212,200,0.2)" }}>
                GPT-4
              </span>
            </div>
            <div className="px-4 flex flex-col gap-3">
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>Describe your content idea below</p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageUpload}
              />
              <div className="w-full rounded-[10px] px-3 py-2.5 flex flex-col gap-2.5" style={{ background: "#252538", border: "1px solid #FFFFFF0F" }}>
                <textarea
                  value={idea}
                  onChange={e => setIdea(e.target.value)}
                  rows={3}
                  placeholder={contextImages.length > 0 && contextImages.some(img => img.thumbnail || img.path)
                    ? "Ask AI about these images or describe your content idea..."
                    : "e.g. Launching my personal finance course for Gen Z — excited, relatable, with a CTA"}
                  className="w-full outline-none resize-none bg-transparent placeholder:text-[#5A5870]"
                  style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#F0EEF8", lineHeight: 1.6 }}
                />
                <div className="flex items-center gap-2">
                  {contextImages.length < MAX_CONTEXT_IMAGES && (
                    <button
                      type="button"
                      disabled={imageUploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 -ml-1.5 rounded-md shrink-0 cursor-pointer transition-opacity hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ background: "#1E1E2E", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      {imageUploading
                        ? <Loader size={11} color="#8A88A0" className="animate-spin" />
                        : <ImagePlus size={14} color="#8A88A0" />}
                    </button>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {contextImages.filter(img => img.thumbnail || img.path).map((img, index) => (
                      <div
                        key={img.id}
                        className="relative rounded-md overflow-hidden shrink-0"
                        style={{ width: 46, height: 46, border: "1px solid rgba(255,255,255,0.1)" }}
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
                            onClick={(e) => { e.stopPropagation(); removeContextImage(index); }}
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
                {TONES.map(t => (
                  <button key={t.value} onClick={() => setTone(t.value)}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-all"
                    style={{ background: tone === t.value ? "#7B2FFF" : "transparent", border: `1px solid ${tone === t.value ? "#7B2FFF" : "rgba(255,255,255,0.07)"}`, color: tone === t.value ? "#F0EEF8" : "#8A88A0", fontFamily: "var(--font-sans)" }}>
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {FORMATS.map(f => (
                  <button key={f.value} onClick={() => setFormat(f.value)}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-all"
                    style={{ background: format === f.value ? "#7B2FFF" : "transparent", border: `1px solid ${format === f.value ? "#7B2FFF" : "rgba(255,255,255,0.07)"}`, color: format === f.value ? "#F0EEF8" : "#8A88A0", fontFamily: "var(--font-sans)" }}>
                    {f.label}
                  </button>
                ))}
              </div>
              <button onClick={handleGenerate} disabled={generating}
                className="w-full py-2.5 rounded-[10px] text-white font-semibold text-[13px] cursor-pointer transition-opacity hover:opacity-90 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: "linear-gradient(97.38deg, #00D4C8 0%, #3B8BFF 100%)", fontFamily: "var(--font-sans)" }}>
                ✨ {generating ? "Generating…" : "Generate Post"}
              </button>
              <div className="rounded-[10px] p-3 min-h-20 flex items-center justify-center" style={{ background: "#252538", border: "1px solid #FFFFFF0F" }}>
                {!generating && !aiCaption && (
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#4A4860", textAlign: "center" }}>
                    Your generated caption will appear here
                  </p>
                )}
                {generating && !aiCaption && (
                  <div className="flex gap-1">
                    {["#00D4C8", "#7B6FFF", "#7B2FFF"].map((color, i) => (
                      <div key={i} className="rounded-full" style={{ width: 4, height: 4, background: color, animation: `dot-pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                    ))}
                    <style>{`@keyframes dot-pulse { 0%,80%,100%{opacity:.3;transform:scale(.8)} 40%{opacity:1;transform:scale(1.2)} }`}</style>
                  </div>
                )}
                {aiCaption && (
                  <p className="w-full max-h-58 overflow-y-auto" style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#F0EEF8", lineHeight: 1.65, whiteSpace: "pre-line" }}>
                    {aiCaption}
                  </p>
                )}
              </div>
              <button onClick={handleUseCaption} disabled={generating || !aiCaption}
                className="w-full py-2 mb-5 rounded-[10px] text-[12px] font-semibold cursor-pointer transition-all hover:opacity-90 flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: "#7B2FFF26", border: "1px solid #7B2FFF4D", color: "#B78FFF", fontFamily: "var(--font-sans)" }}>
                ↑ Use this post
              </button>
            </div>
          </div>

          <PostPreview caption={caption} firstUsername={firstUsername} extraCount={extraCount} uploadedMedia={uploadedMedia} />
        </div>
      </div>
    </div>
  );
};

export default withPageTitle("AI Post Writer", AIPostWriter, "Generate posts with AI assistance");
