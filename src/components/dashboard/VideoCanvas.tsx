"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, ImageDown, ArrowRight, Play } from "lucide-react";
import toast from "react-hot-toast";
import VideoExportButton from "@/components/dashboard/VideoExportButton";

export type CanvasState = "idle" | "loading" | "result";
export type VideoFormat = "9:16" | "16:9" | "1:1";
export type VideoDuration = "30s" | "60s" | "90s";

export interface VideoCanvasProps {
  canvasState: CanvasState;
  onRegenerate: () => void;
  format: VideoFormat;
  duration: VideoDuration;
  prompt?: string;
  videoUrl?: string;
}

function CanvasIdle() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="size-16 rounded-2xl flex items-center justify-center">
        <Play size={40} style={{ color: "var(--color-muted3)" }} />
      </div>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 13,
          color: "var(--color-muted3)",
        }}
      >
        Describe your video and hit Generate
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
        Generating with Runway…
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

const FORMAT_DIMS: Record<VideoFormat, { w: number; h: number }> = {
  "9:16": { w: 180, h: 320 },
  "16:9": { w: 320, h: 180 },
  "1:1": { w: 260, h: 260 },
};

function CanvasResult({
  format,
  duration,
  prompt,
}: {
  format: VideoFormat;
  duration: VideoDuration;
  prompt?: string;
}) {
  const { w, h } = FORMAT_DIMS[format];
  const title = prompt?.slice(0, 40) || "Generated video";

  return (
    <div
      className="flex flex-col items-center gap-4 w-full px-4 max-h-full overflow-hidden"
      style={{ maxWidth: w + 80 }}
    >
      <div
        className="rounded-xl flex items-center justify-center relative w-full"
        style={{
          aspectRatio: `${w} / ${h}`,
          maxWidth: w,
          maxHeight: "calc(100% - 80px)",
          background:
            "linear-gradient(135deg, #0d1b4b 0%, #1e1b69 50%, #0a1832 100%)",
          border: "1px solid var(--color-border2)",
          boxShadow: "0 4px 32px rgba(59,139,255,0.2)",
        }}
      >
        <div
          className="p-3 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
          style={{
            background: "#FFFFFF1A",
            backdropFilter: "blur(10px)",
            border: "1px solid #FFFFFF2E",
          }}
        >
          <Play
            size={20}
            fill="white"
            color="white"
            style={{ marginLeft: 2 }}
          />
        </div>
      </div>
      <div className="flex flex-col items-center gap-1">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            fontWeight: 600,
            color: "var(--color-off-white)",
          }}
        >
          {title}…
        </p>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            color: "var(--color-muted)",
          }}
        >
          {duration} · {format} · Cinematic · 4K
        </p>
      </div>
      <div
        className="rounded-full overflow-hidden w-full"
        style={{
          maxWidth: 320,
          height: 3,
          background: "var(--color-border)",
        }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: "58%",
            background: "linear-gradient(90deg, #3B8BFF 0%, var(--color-primary) 100%)",
          }}
        />
      </div>
    </div>
  );
}

export default function VideoCanvas({
  canvasState,
  onRegenerate,
  format,
  duration,
  prompt,
  videoUrl,
}: VideoCanvasProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const canSave = Boolean(videoUrl);

  const handleSave = async () => {
    if (!videoUrl) {
      toast.error("No video to save yet");
      return;
    }
    if (isSaving) return;
    setIsSaving(true);
    try {
      const res = await fetch("/api/media/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoUrl }),
      });
      if (!res.ok) throw new Error();
      toast.success("Saved to gallery");
    } catch {
      toast.error("Failed to save video");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="flex-1 flex flex-col overflow-hidden bg-[var(--color-surface-800)] rounded-xl border border-[var(--color-border)] px-4"
      style={{ scrollPaddingBlock: "16px" }}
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
          Video Preview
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
        className="flex-1 min-h-0 overflow-hidden rounded-xl border border-[var(--color-border)] flex items-center justify-center py-2"
        style={{ background: "var(--color-dark4)", marginBottom: 16 }}
      >
        {canvasState === "idle" && <CanvasIdle />}
        {canvasState === "loading" && <CanvasLoading />}
        {canvasState === "result" && (
          <CanvasResult format={format} duration={duration} prompt={prompt} />
        )}
      </div>

      {canvasState === "result" && (
        <div className="shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center justify-center gap-2.5 py-4">
          <button
            onClick={onRegenerate}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:bg-(--hover-subtle)"
            style={{
              fontFamily: "var(--font-sans)",
              background: "var(--color-border)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "var(--color-muted2)",
            }}
          >
            <RefreshCw size={13} /> Regenerate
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
            <ImageDown size={13} /> {isSaving ? "Saving…" : "Save to Gallery"}
          </button>
          <button
            onClick={() => router.push("/create-post")}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-85"
            style={{
              fontFamily: "var(--font-sans)",
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
              boxShadow: "0 2px 16px color-mix(in srgb,var(--color-primary) 40%,transparent)",
            }}
          >
            Use in Post <ArrowRight size={13} />
          </button>
          <VideoExportButton videoUrl={videoUrl} />
        </div>
      )}
    </div>
  );
}
