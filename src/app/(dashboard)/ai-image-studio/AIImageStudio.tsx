"use client";

import { useState, useRef } from "react";
import { useSWRConfig } from "swr";
import toast from "react-hot-toast";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import ImageCanvas, {
  type CanvasState,
  type AspectRatio,
} from "@/components/dashboard/ImageCanvas";
import { useApiQuery } from "@/lib/api/useApi";
import {
  generatedImagesUrl,
  type GeneratedImage,
  type GalleryResponse,
  type MediaItem,
} from "@/lib/api";
import {
  generateImageAction,
  uploadReferenceImageAction,
} from "@/actions/aiImage";
import Image from "next/image";
import Empty from "@/components/ui/Empty";
import { ImageIcon, ImagePlus, Loader, Sparkles, X } from "lucide-react";

const ASPECT_RATIOS: AspectRatio[] = ["1:1", "16:9", "9:16", "4:5"];
const MAX_PROMPT_LENGTH = 2500;

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="uppercase mb-2"
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.09em",
        color: "var(--color-muted3)",
      }}
    >
      {children}
    </p>
  );
}

function SelectPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="flex-1 py-2 rounded-lg text-[12px] font-semibold cursor-pointer transition-all"
      style={{
        fontFamily: "var(--font-sans)",
        background: active
          ? "color-mix(in srgb,var(--color-primary) 12%,transparent)"
          : "var(--color-dark4)",
        border: active
          ? "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)"
          : "1px solid var(--color-border)",
        color: active ? "var(--color-primary-soft)" : "var(--color-muted3)",
      }}
    >
      {children}
    </button>
  );
}

const AIImageStudio = ({
  initialGallery,
}: {
  initialGallery?: GalleryResponse | null;
}) => {
  const { mutate } = useSWRConfig();
  const [prompt, setPrompt] = useState("");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("1:1");
  const [canvasState, setCanvasState] = useState<CanvasState>("idle");
  const [referenceImage, setReferenceImage] = useState<MediaItem | null>(null);
  const [imageUploading, setImageUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<{
    aspectRatio: AspectRatio;
    images: GeneratedImage[];
  }>({
    aspectRatio: "1:1",
    images: [],
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Maximum image size is 5 MB.");
      return;
    }
    setImageUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const uploaded = await uploadReferenceImageAction(fd);
      setReferenceImage({
        id: uploaded.id,
        path: uploaded.path,
        alt: "",
        thumbnail: "",
        thumbnailTimestamp: 0,
      });
    } catch {
      toast.error("Failed to upload reference image. Please try again.");
    } finally {
      setImageUploading(false);
    }
  };

  const { data: galleryData, isLoading: galleryLoading } =
    useApiQuery<GalleryResponse>(generatedImagesUrl(1), undefined, {
      fallbackData: initialGallery ?? undefined,
    });
  const recentImages = galleryData?.results.slice(0, 4) ?? [];

  const runGenerate = async () => {
    setCanvasState("loading");
    try {
      const images = await generateImageAction({
        prompt,
        aspectRatio,
        imageUrl: referenceImage?.path,
      });
      setResult({ aspectRatio, images });
      setCanvasState("result");
      toast.success("Image generated!");
    } catch {
      setCanvasState("idle");
      toast.error("Generation failed. Please try again.");
    }
  };

  const handleSaveSuccess = () => {
    mutate(generatedImagesUrl(1));
  };

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast.error("Please describe your image first");
      return;
    }
    runGenerate();
  };
  const isGenerating = canvasState === "loading";
  const isPromptLimitReached = prompt.length >= MAX_PROMPT_LENGTH;

  return (
    <div className="ai-page-layout">
      <div
        className="shrink-0 rounded-xl flex flex-col overflow-y-auto pb-2 w-full min-w-[280px] lg:max-w-[400px]"
        style={{
          border: "1px solid var(--color-border)",
          background: "var(--color-surface-800)",
        }}
      >
        <div className="px-5 py-4 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 14,
                fontWeight: 700,
                color: "var(--color-off-white)",
              }}
            >
              🎨 Image Studio
            </span>
            <span
              className="px-2 py-0.5 rounded-xl text-[10px] font-bold tracking-wide"
              style={{
                background:
                  "linear-gradient(105.86deg, rgba(0,212,200,0.15) 0%, color-mix(in srgb,var(--color-primary) 10%,transparent) 100%)",
                border: "1px solid #00D4C840",
                color: "#00D4C8",
                fontFamily: "var(--font-sans)",
              }}
            >
              Flux 2 Pro
            </span>
          </div>

          <div>
            <SectionLabel>Describe your image</SectionLabel>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
            <div
              className="w-full rounded-xl flex flex-col gap-2.5 transition-all"
              style={{
                background: "var(--color-dark4)",
                border: "1px solid var(--color-border)",
                padding: "10px 14px",
              }}
            >
              <textarea
                value={prompt}
                onChange={(e) =>
                  setPrompt(e.target.value.slice(0, MAX_PROMPT_LENGTH))
                }
                placeholder="Futuristic minimalist desk setup, golden hour lighting, coffee mug, subtle neon purple and teal accents, 4K, ultra detailed"
                rows={6}
                maxLength={MAX_PROMPT_LENGTH}
                className="w-full resize-none outline-none bg-transparent"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 13,
                  color: "var(--color-off-white)",
                  lineHeight: 1.65,
                }}
              />
              <div className="flex items-center gap-2">
                {!referenceImage && (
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
                {referenceImage && (
                  <div
                    className="relative rounded-md overflow-hidden shrink-0"
                    style={{
                      width: 46,
                      height: 46,
                      border: "1px solid var(--color-border2)",
                    }}
                  >
                    {(referenceImage.thumbnail || referenceImage.path) && (
                      <Image
                        src={referenceImage.thumbnail || referenceImage.path}
                        alt="Reference image"
                        fill
                        sizes="46px"
                        className="object-cover"
                        unoptimized
                      />
                    )}
                    <button
                      onClick={() => setReferenceImage(null)}
                      className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
                      style={{ background: "rgba(0,0,0,0.6)" }}
                    >
                      <X size={14} color="white" />
                    </button>
                  </div>
                )}
                <span
                  className={`ml-auto font-sans text-[11px] ${isPromptLimitReached ? "text-[#F59E0B]" : "text-muted3"}`}
                >
                  {prompt.length}/{MAX_PROMPT_LENGTH}
                </span>
              </div>
            </div>
            {isPromptLimitReached && (
              <p className="text-[11px] mt-1 text-[#F59E0B] font-sans">
                Maximum 2,500 characters reached.
              </p>
            )}
          </div>

          <div>
            <SectionLabel>Aspect Ratio</SectionLabel>
            <div className="flex gap-1.5">
              {ASPECT_RATIOS.map((r) => (
                <SelectPill
                  key={r}
                  active={aspectRatio === r}
                  onClick={() => setAspectRatio(r)}
                >
                  {r}
                </SelectPill>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{
              background: "var(--color-generate-btn)",
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "var(--color-on-primary)",
            }}
          >
            <Sparkles className="size-4" /> Generate Image
          </button>
        </div>

        <div className="px-5 pb-4">
          <SectionLabel>Recent Generations</SectionLabel>
          {galleryLoading ? (
            <div className="grid grid-cols-2 gap-2 mt-1">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl animate-pulse"
                  style={{
                    aspectRatio: "1/1",
                    background: "var(--color-dark4)",
                  }}
                />
              ))}
            </div>
          ) : recentImages.length === 0 ? (
            <Empty
              icon={ImageIcon}
              title="No generations yet"
              description="Generate your first image above"
              py="py-6"
            />
          ) : (
            <div className="grid grid-cols-2 gap-2 mt-1">
              {recentImages.map((img) => (
                <div
                  key={img.id}
                  className="relative rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:scale-[1.03]"
                  style={{
                    aspectRatio: "1/1",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  {img.type === "video" ? (
                    <>
                      <video
                        src={img.path}
                        poster={img.thumbnail ?? undefined}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div
                          className="flex items-center justify-center rounded-full"
                          style={{
                            width: 28,
                            height: 28,
                            background: "rgba(0,0,0,0.55)",
                            backdropFilter: "blur(4px)",
                            border: "1px solid rgba(255,255,255,0.2)",
                          }}
                        >
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 24 24"
                            fill="#fff"
                          >
                            <polygon points="5,3 19,12 5,21" />
                          </svg>
                        </div>
                      </div>
                    </>
                  ) : (
                    <Image
                      src={img.thumbnail ?? img.path}
                      alt={img.name}
                      height={125}
                      width={125}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ImageCanvas
        canvasState={canvasState}
        onRegenerate={runGenerate}
        aspectRatio={result.aspectRatio}
        images={result.images}
        onSaveSuccess={handleSaveSuccess}
      />
    </div>
  );
};

export default withPageTitle(
  "AI Image Studio",
  AIImageStudio,
  "Generate images with Flux 2 Pro",
);
