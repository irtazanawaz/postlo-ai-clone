"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import Dropdown from "@/components/ui/Dropdown";
import VideoCanvas, {
  type CanvasState,
  type VideoFormat,
  type VideoDuration,
} from "@/components/dashboard/VideoCanvas";

const DURATION_OPTIONS = [
  { value: "30s", label: "30 seconds" },
  { value: "60s", label: "60 seconds" },
  { value: "90s", label: "90 seconds" },
];

const FORMAT_OPTIONS = [
  { value: "9:16", label: "9:16 Vertical" },
  { value: "16:9", label: "16:9 Landscape" },
  { value: "1:1", label: "1:1 Square" },
];

// TODO: replace with real API data
const RECENT_VIDEOS = [
  {
    id: "1",
    title: "Morning routine aes…",
    meta: "30s · 9:16 · Cinematic",
    status: "Ready",
    icon: "/icons/🖥️.png",
    gradient:
      "linear-gradient(135deg,rgba(59,139,255,0.35) 0%,rgba(123,47,255,0.25) 100%)",
  },
  {
    id: "2",
    title: "Finance tips Gen Z …",
    meta: "15s · 9:16 · Social",
    status: "Ready",
    icon: "/icons/💸.png",
    gradient:
      "linear-gradient(135deg,rgba(255,107,74,0.35) 0%,rgba(123,47,255,0.25) 100%)",
  },
  {
    id: "3",
    title: "Eco office timel…",
    meta: "30s · 16:9 · Timelapse",
    status: "Generating",
    icon: "/icons/🌿.png",
    gradient:
      "linear-gradient(135deg,rgba(34,212,107,0.3) 0%,rgba(59,139,255,0.2) 100%)",
  },
];

// TODO: replace with POST /api/ai/generate-video
async function generateVideo(_params: {
  prompt: string;
  duration: VideoDuration;
  format: VideoFormat;
}): Promise<{ videoUrl: string }> {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return { videoUrl: "" };
}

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

const AIVideoGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState<VideoDuration>("30s");
  const [format, setFormat] = useState<VideoFormat>("9:16");
  const [canvasState, setCanvasState] = useState<CanvasState>("idle");
  const [videoUrl, setVideoUrl] = useState<string | undefined>(undefined);
  // Snapshot format/duration at generation time so canvas stays stable if user changes selections mid-flight
  const committedFormatRef = useRef<VideoFormat>("9:16");
  const committedDurationRef = useRef<VideoDuration>("30s");

  const runGenerate = async () => {
    committedFormatRef.current = format;
    committedDurationRef.current = duration;
    setCanvasState("loading");
    try {
      const result = await generateVideo({ prompt, duration, format });
      setVideoUrl(result.videoUrl || undefined);
      setCanvasState("result");
      toast.success("Video generated!");
    } catch {
      setCanvasState("idle");
      toast.error("Generation failed. Please try again.");
    }
  };

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast.error("Please describe your video first");
      return;
    }
    runGenerate();
  };
  const handleRegenerate = () => {
    if (!prompt.trim()) {
      toast.error("Please describe your video first");
      return;
    }
    runGenerate();
  };
  const isGenerating = canvasState === "loading";

  return (
    <div className="ai-page-layout">
      {/* Settings Panel */}
      <div
        className="shrink-0 rounded-xl flex flex-col lg:max-w-75 overflow-y-auto pb-2"
        style={{
          border: "1px solid var(--color-border)",
          minWidth: 280,
          background: "var(--color-surface-800)",
        }}
      >
        <div className="p-5 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 14,
                fontWeight: 700,
                color: "var(--color-off-white)",
              }}
            >
              🎬 Video Generator
            </span>
            <span
              className="px-2 py-0.5 rounded-xl text-[10px] font-bold tracking-wide"
              style={{
                background:
                  "linear-gradient(105.86deg,rgba(59,139,255,0.15) 0%,rgba(123,47,255,0.1) 100%)",
                border: "1px solid rgba(59,139,255,0.35)",
                color: "#3B8BFF",
                fontFamily: "var(--font-sans)",
              }}
            >
              RUNWAY
            </span>
          </div>

          <div>
            <SectionLabel>Describe your video</SectionLabel>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value.slice(0, 500))}
              placeholder="A satisfying morning routine for a content creator — aesthetic, calm, plants, warm light, soft lo-fi music, auto-captions. 30 seconds vertical."
              rows={4}
              className="w-full rounded-xl resize-none outline-none transition-all"
              style={{
                background: "var(--color-dark4)",
                border: "1px solid var(--color-border)",
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                color: "var(--color-off-white)",
                lineHeight: 1.65,
                padding: "10px 14px",
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor = "rgba(59,139,255,0.4)")
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor = "var(--color-border)")
              }
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div>
              <SectionLabel>Duration</SectionLabel>
              <Dropdown
                options={DURATION_OPTIONS}
                value={duration}
                onChange={(v) => setDuration(v as VideoDuration)}
              />
            </div>
            <div>
              <SectionLabel>Format</SectionLabel>
              <Dropdown
                options={FORMAT_OPTIONS}
                value={format}
                onChange={(v) => setFormat(v as VideoFormat)}
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(99.54deg, #3B8BFF 0%, #7B2FFF 100%)",
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "#fff",
            }}
          >
            🎬 {isGenerating ? "Generating…" : "Generate Video (1 Credit)"}
          </button>
        </div>

        {/* Recent Videos */}
        <div className="px-5 flex flex-col gap-2">
          <SectionLabel>My AI Videos</SectionLabel>
          {RECENT_VIDEOS.map(({ id, title, meta, status, icon, gradient }) => (
            <div
              key={id}
              className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all hover:bg-white/4"
              style={{ border: "1px solid var(--color-border)" }}
            >
              <div
                className="shrink-0 rounded-lg flex items-center justify-center"
                style={{ width: 65, height: 50, background: gradient }}
              >
                <Image src={icon} alt={title} width={24} height={24} />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="truncate"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--color-off-white)",
                  }}
                >
                  {title}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 11,
                    color: "var(--color-muted)",
                    marginTop: 3,
                  }}
                >
                  {meta}
                </p>
              </div>
              <span
                className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold"
                style={{
                  background:
                    status === "Ready"
                      ? "rgba(34,197,94,0.15)"
                      : "rgba(0,212,200,0.12)",
                  color: status === "Ready" ? "#22C55E" : "#00D4C8",
                  border: `1px solid ${status === "Ready" ? "rgba(34,197,94,0.3)" : "rgba(0,212,200,0.25)"}`,
                  fontFamily: "var(--font-sans)",
                }}
              >
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Canvas */}
      <VideoCanvas
        canvasState={canvasState}
        onRegenerate={handleRegenerate}
        format={committedFormatRef.current}
        duration={committedDurationRef.current}
        prompt={prompt}
        videoUrl={videoUrl}
      />
    </div>
  );
};

export default withPageTitle(
  "AI Video Generator",
  AIVideoGenerator,
  "Turn prompts into short-form videos",
);
