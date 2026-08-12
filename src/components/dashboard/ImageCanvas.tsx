"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Palette, RefreshCw, ImageDown, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { saveGeneratedImagesAction } from "@/actions/aiImage";
import { useMediaTransferStore } from "@/lib/stores/mediaTransferStore";
import { useDraftPostStore } from "@/lib/stores/draftPostStore";

export type CanvasState = "idle" | "loading" | "result";
export type AspectRatio = "1:1" | "16:9" | "9:16" | "4:5";
export type Variations = 1 | 2 | 4;

export interface ImageCanvasProps {
  canvasState: CanvasState;
  onRegenerate: () => void;
  aspectRatio: AspectRatio;
  images?: { id: string; url?: string; path: string }[];
  onSaveSuccess?: () => void;
}

const RATIO_DIMS: Record<AspectRatio, { w: number; h: number }> = {
  "1:1": { w: 300, h: 300 },
  "16:9": { w: 320, h: 180 },
  "9:16": { w: 180, h: 320 },
  "4:5": { w: 240, h: 300 },
};

function CanvasIdle() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="size-16 rounded-2xl flex items-center justify-center">
        <Palette size={40} style={{ color: "var(--color-muted3)" }} />
      </div>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 13,
          color: "var(--color-muted3)",
        }}
      >
        Describe your image and hit Generate
      </p>
    </div>
  );
}

function CanvasLoading() {
  const dotColors = ["#00D4C8", "#7B6FFF", "var(--color-primary)"];
  return (
    <div
      className="flex flex-col items-center gap-5 w-full px-8"
      style={{ maxWidth: 480 }}
    >
      <style>{`
        @keyframes dot-pulse {
          0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
          40%            { opacity: 1;   transform: scale(1.2); }
        }
        @keyframes bar-fill {
          from { width: 20%; }
          to   { width: 95%; }
        }
      `}</style>
      <div className="flex gap-1 items-center">
        {dotColors.map((color, i) => (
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
      </div>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 13,
          fontWeight: 500,
          color: "var(--color-muted)",
        }}
      >
        Generating your image...
      </p>
      <div
        className="rounded-full overflow-hidden"
        style={{
          width: "100%",
          height: 3,
          background: "var(--color-border)",
        }}
      >
        <div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #00D4C8 0%, var(--color-primary) 100%)",
            animation: "bar-fill 2.5s ease-in-out infinite alternate",
          }}
        />
      </div>
    </div>
  );
}

function CanvasResultImage({
  aspectRatio,
  images,
}: {
  aspectRatio: AspectRatio;
  images: { id: string; path: string }[];
}) {
  const { w, h } = RATIO_DIMS[aspectRatio];
  const cols = images.length === 1 ? 1 : 2;
  const maxW = images.length === 1 ? w : w * 2 + 8;

  return (
    <div
      className="grid gap-2 px-4"
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        width: "100%",
        maxWidth: maxW,
      }}
    >
      {images.map((img) => (
        <div
          key={img.id}
          className="rounded-xl overflow-hidden"
          style={{
            aspectRatio: `${w} / ${h}`,
            border: "1px solid var(--color-border2)",
            boxShadow: "0 4px 24px color-mix(in srgb,var(--color-primary) 20%,transparent)",
          }}
        >
          <img src={img.path} alt="" className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  );
}

export default function ImageCanvas({
  canvasState,
  onRegenerate,
  aspectRatio,
  images,
  onSaveSuccess,
}: ImageCanvasProps) {
  const safeImages = Array.isArray(images) ? images : [];
  const router = useRouter();
  const setPendingMedia = useMediaTransferStore((s) => s.setPendingMedia);
  const [isSaving, setIsSaving] = useState(false);
  const canSave = safeImages.length > 0;
  const isResult = canvasState === "result";
  const shouldTopAlignResult = isResult && safeImages.length >= 4;

  const handleSave = async () => {
    if (!canSave || isSaving) return;
    setIsSaving(true);
    try {
      await saveGeneratedImagesAction(safeImages.map((img) => img.url ?? img.path));
      toast.success("Saved to gallery!");
      onSaveSuccess?.();
    } catch {
      toast.error("Failed to save. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleUseInPost = () => {
    useDraftPostStore.getState().clearDraft();
    setPendingMedia(
      safeImages.map((img) => ({
        id: img.id,
        path: img.path,
        alt: "",
        thumbnail: "",
        thumbnailTimestamp: 0,
      })),
    );
    router.push("/create-post");
  };

  return (
    <div
      className="flex-1 min-h-0 min-w-0 flex flex-col overflow-hidden bg-[var(--color-surface-800)] rounded-xl border border-[var(--color-border)] px-4"
      style={{ paddingBottom: "16px" }}
    >
      <div className="flex items-center justify-between py-3.5">
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            fontWeight: 600,
            color: "var(--color-off-white)",
          }}
        >
          Canvas
        </span>
        <span
          className="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide"
          style={{
            border: "1px solid #00D4C840",
            color: "#00D4C8",
            fontFamily: "var(--font-sans)",
          }}
        >
          4K READY
        </span>
      </div>

      <div
        className={`flex-1 min-h-0 rounded-xl py-2 border border-[var(--color-border)] flex justify-center overflow-auto ${
          shouldTopAlignResult ? "items-start pt-4" : "items-center"
        }`}
        style={{ background: "var(--color-dark4)" }}
      >
        {canvasState === "idle" && <CanvasIdle />}
        {canvasState === "loading" && <CanvasLoading />}
        {canvasState === "result" && (
          <CanvasResultImage aspectRatio={aspectRatio} images={safeImages} />
        )}
      </div>

      {canvasState === "result" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center justify-center gap-2.5 pt-4">
          <button
            onClick={onRegenerate}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:bg-(--hover-subtle)"
            style={{
              fontFamily: "var(--font-sans)",
              background: "var(--color-border)",
              border: "1px solid var(--color-border2)",
              color: "var(--color-muted2)",
            }}
          >
            <RefreshCw size={13} />
            Regenerate
          </button>
          <button
            onClick={handleSave}
            disabled={!canSave || isSaving}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-85 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{
              fontFamily: "var(--font-sans)",
              background: "rgba(0,212,200,0.1)",
              border: "1px solid rgba(0,212,200,0.22)",
              color: "#00D4C8",
            }}
          >
            <ImageDown size={13} />
            {isSaving ? "Saving..." : "Save to Gallery"}
          </button>
          <button
            onClick={handleUseInPost}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-85"
            style={{
              fontFamily: "var(--font-sans)",
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
              boxShadow: "0 2px 16px color-mix(in srgb,var(--color-primary) 40%,transparent)",
            }}
          >
            Use in Post
            <ArrowRight size={13} />
          </button>
        </div>
      )}
    </div>
  );
}
