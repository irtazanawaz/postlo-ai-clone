"use client";

import { useState, useRef } from "react";
import { Heart, MessageCircle, Bookmark, Share2, Music2, Play, Pause, Maximize } from "lucide-react";
import { isVideo, mediaSrc, Avatar, type LayoutProps } from "./shared";
import type { MediaItem } from "@/types/media";

const SIDEBAR_ACTIONS = [
  { Icon: Heart, label: "1.2K" },
  { Icon: MessageCircle, label: "89" },
  { Icon: Bookmark, label: "346" },
  { Icon: Share2, label: "Share" },
];

function getFilename(path: string): string {
  const name = path.split("/").pop()?.split("?")[0] ?? "";
  const dot = name.lastIndexOf(".");
  return (dot > 0 ? name.slice(0, dot) : name) || "—";
}

function getFormat(path: string): string {
  const name = path.split("/").pop()?.split("?")[0] ?? "";
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(dot + 1).toUpperCase() : "—";
}

function formatSize(bytes?: number): string {
  if (!bytes) return "—";
  if (bytes >= 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)}GB`;
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)}MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${bytes}B`;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface MetaCell {
  label: string;
  value: string;
}

function MediaFooter({
  media,
  resolution,
}: {
  media: MediaItem;
  resolution: string;
}) {
  const cells: MetaCell[] = [
    { label: "Filename", value: getFilename(media.path) },
    { label: "Format", value: getFormat(media.path) },
    { label: "Resolution", value: resolution },
    { label: "Size", value: formatSize(media.size) },
  ];

  return (
    <div
      className="w-full"
      style={{
        background: "var(--color-dark4)",
        border: "1px solid var(--color-border)",
        borderTop: "none",
        borderRadius: "0 0 12px 12px",
      }}
    >
      <div style={{ height: 1, background: "var(--color-border)" }} />
      <div className="grid grid-cols-4">
        {cells.map(({ label, value }, i) => (
          <div
            key={label}
            className="flex flex-col gap-0.5 px-1.5 py-2.5"
            style={{
              borderRight:
                i < cells.length - 1 ? "1px solid var(--color-border)" : "none",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 9,
                color: "var(--color-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.6px",
                fontWeight: 600,
              }}
            >
              {label}
            </span>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                color: "var(--color-off-white)",
                fontWeight: 500,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
              title={value}
            >
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TikTokLayout({
  caption,
  uploadedMedia,
  username,
  avatarUrl,
}: LayoutProps) {
  const firstMedia = uploadedMedia[0];
  const [resolution, setResolution] = useState("—");
  const [duration, setDuration] = useState("—");
  const [totalSecs, setTotalSecs] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setIsPlaying(true); }
    else { v.pause(); setIsPlaying(false); }
  }

  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Number(e.target.value);
    setCurrentTime(Number(e.target.value));
  }

  function handleFullscreen() {
    videoRef.current?.requestFullscreen?.();
  }

  return (
    <div className="w-full flex flex-col">
      <div
        className="relative overflow-hidden select-none w-full"
        style={{
          aspectRatio: "9/16",
          background: "#0a0a0a",
          borderRadius: firstMedia ? "12px 12px 0 0" : 12,
        }}
      >
        {firstMedia ? (
          isVideo(firstMedia) ? (
            <>
              <video
                ref={videoRef}
                src={firstMedia.path}
                className="w-full h-full object-cover"
                playsInline
                preload="metadata"
                onLoadedMetadata={(e) => {
                  const v = e.currentTarget;
                  if (v.videoWidth && v.videoHeight) {
                    setResolution(`${v.videoWidth}×${v.videoHeight}`);
                  }
                  if (v.duration && isFinite(v.duration)) {
                    setDuration(formatDuration(v.duration));
                    setTotalSecs(v.duration);
                  }
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
              {/* Custom player bar */}
              <div
                className="absolute inset-x-0 bottom-0 flex flex-col"
                style={{ background: "rgba(0,0,0,0.55)", paddingBottom: 6 }}
              >
                {/* Progress bar */}
                <input
                  type="range"
                  min={0}
                  max={totalSecs || 1}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full"
                  style={{ height: 3, accentColor: "#fff", cursor: "pointer", marginBottom: 4 }}
                />
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <button onClick={togglePlay} style={{ color: "#fff", lineHeight: 0 }}>
                      {isPlaying ? <Pause size={14} fill="#fff" strokeWidth={0} /> : <Play size={14} fill="#fff" strokeWidth={0} />}
                    </button>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#fff", fontWeight: 600, letterSpacing: "0.3px" }}>
                      {formatDuration(currentTime)}&nbsp;<span style={{ opacity: 0.5 }}>|</span>&nbsp;{duration}
                    </span>
                  </div>
                  <button onClick={handleFullscreen} style={{ color: "#fff", lineHeight: 0 }}>
                    <Maximize size={13} strokeWidth={2} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <img
              src={mediaSrc(firstMedia)}
              alt=""
              className="w-full h-full object-cover"
              draggable={false}
              onLoad={(e) => {
                const img = e.currentTarget;
                if (img.naturalWidth && img.naturalHeight) {
                  setResolution(`${img.naturalWidth}×${img.naturalHeight}`);
                }
              }}
            />
          )
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-3"
            style={{
              background:
                "linear-gradient(160deg,#1a0a1e 0%,#0d0d14 50%,#0a1a14 100%)",
            }}
          >
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: 56,
                height: 56,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <Music2 size={26} color="rgba(255,255,255,0.35)" />
            </div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                color: "rgba(255,255,255,0.25)",
              }}
            >
              Upload a video or image
            </p>
          </div>
        )}

        <div
          className="absolute inset-x-0 bottom-0"
          style={{
            height: "55%",
            background:
              "linear-gradient(to top, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0.22) 65%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        <div className="absolute right-2 bottom-14 flex flex-col items-center gap-4">
          <div
            className="flex flex-col items-center"
            style={{ marginBottom: 4 }}
          >
            <div className="relative">
              <Avatar url={avatarUrl} name={username} size={36} />
              <div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center justify-center rounded-full"
                style={{
                  width: 18,
                  height: 18,
                  background: "#EE1D52",
                  border: "1.5px solid #0a0a0a",
                  fontSize: 11,
                  color: "#fff",
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                +
              </div>
            </div>
          </div>

          {SIDEBAR_ACTIONS.map(({ Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-0.5">
              <div
                className="flex items-center justify-center rounded-full"
                style={{
                  width: 36,
                  height: 36,
                  background: "rgba(255,255,255,0.12)",
                }}
              >
                <Icon size={18} color="#fff" strokeWidth={2} />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 10,
                  color: "#fff",
                  fontWeight: 500,
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* <div
          className="absolute inset-x-0 bottom-0 px-3 pb-3"
          style={{ paddingRight: 56 }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              fontWeight: 700,
              color: "#fff",
              marginBottom: 3,
            }}
          >
            @{username}
          </p>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 11,
              color: "rgba(255,255,255,0.88)",
              lineHeight: 1.45,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              marginBottom: 8,
            }}
          >
            {caption || "Your caption will appear here…"}
          </p>
          <div className="flex items-center gap-2">
            <div
              className="shrink-0 rounded-full flex items-center justify-center"
              style={{
                width: 22,
                height: 22,
                background: "linear-gradient(135deg,#333,#111)",
                border: "2px solid rgba(255,255,255,0.15)",
                animation: "tiktok-spin 4s linear infinite",
              }}
            >
              <div
                className="rounded-full"
                style={{
                  width: 7,
                  height: 7,
                  background: "#fff",
                  opacity: 0.8,
                }}
              />
            </div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 10,
                color: "rgba(255,255,255,0.65)",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
            >
              Original sound – {username}
            </p>
          </div>
        </div> */}

        <style>{`@keyframes tiktok-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>

      {/* Media footer */}
      {firstMedia && <MediaFooter media={firstMedia} resolution={resolution} />}
    </div>
  );
}
