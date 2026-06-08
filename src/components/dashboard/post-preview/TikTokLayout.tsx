"use client";

import { useState, useRef } from "react";
import {
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Music2,
  Play,
  Pause,
  Maximize,
} from "lucide-react";
import { isVideo, mediaSrc, Avatar, type LayoutProps } from "./shared";

const SIDEBAR_ACTIONS = [
  { Icon: Heart, label: "1.2K" },
  { Icon: MessageCircle, label: "89" },
  { Icon: Bookmark, label: "346" },
  { Icon: Share2, label: "Share" },
];

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function TikTokLayout({
  caption,
  uploadedMedia,
  username,
  avatarUrl,
}: LayoutProps) {
  const firstMedia = uploadedMedia[0];
  const [duration, setDuration] = useState("—");
  const [totalSecs, setTotalSecs] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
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
    <div className="w-full">
      <div className="relative overflow-hidden select-none w-full aspect-[9/16] bg-[#0a0a0a] rounded-lg">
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
                  if (v.duration && isFinite(v.duration)) {
                    setDuration(formatDuration(v.duration));
                    setTotalSecs(v.duration);
                  }
                }}
                onTimeUpdate={(e) =>
                  setCurrentTime(e.currentTarget.currentTime)
                }
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
              {/* Custom player bar */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col bg-black/55 pb-1.5">
                <input
                  type="range"
                  min={0}
                  max={totalSecs || 1}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-0.75 accent-white cursor-pointer mb-1"
                />
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={togglePlay}
                      className="text-white leading-[0]"
                    >
                      {isPlaying ? (
                        <Pause size={14} fill="#fff" strokeWidth={0} />
                      ) : (
                        <Play size={14} fill="#fff" strokeWidth={0} />
                      )}
                    </button>
                    <span className="font-sans text-[11px] text-white font-semibold tracking-[0.3px]">
                      {formatDuration(currentTime)}&nbsp;
                      <span className="opacity-50">|</span>&nbsp;{duration}
                    </span>
                  </div>
                  <button
                    onClick={handleFullscreen}
                    className="text-white leading-[0]"
                  >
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
            <div className="flex items-center justify-center rounded-full size-14 bg-white/6 border border-white/10">
              <Music2 size={26} className="text-white/35" />
            </div>
            <p className="font-sans text-[11px] text-white/25">
              Upload a video or image
            </p>
          </div>
        )}

        {/* Bottom gradient */}
        <div
          className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.22) 65%, transparent 100%)",
          }}
        />

        <div className="absolute right-2 bottom-14 flex flex-col items-center gap-4">
          <div className="flex flex-col items-center mb-1">
            <div className="relative">
              <Avatar url={avatarUrl} name={username} size={36} />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center justify-center rounded-full size-[18px] bg-[#EE1D52] border-[1.5px] border-[#0a0a0a] text-[11px] text-white font-bold leading-none">
                +
              </div>
            </div>
          </div>

          {SIDEBAR_ACTIONS.map(({ Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-0.5">
              <div className="flex items-center justify-center rounded-full size-9 bg-white/12">
                <Icon size={18} className="text-white" strokeWidth={2} />
              </div>
              <span className="font-sans text-[10px] text-white font-medium">
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-0 px-3 pb-3 pr-14 pointer-events-none">
          <p className="font-sans text-xs font-bold text-white mb-0.75">
            @{username}
          </p>
          <p className="font-sans text-[11px] text-white/88 leading-[1.45] line-clamp-2 mb-2">
            {caption || "Your caption will appear here…"}
          </p>
          <div className="flex items-center gap-2">
            <div
              className="shrink-0 rounded-full flex items-center justify-center size-[22px] border-2 border-white/15"
              style={{
                background: "linear-gradient(135deg,#333,#111)",
                animation: "tiktok-spin 4s linear infinite",
              }}
            >
              <div className="rounded-full size-[7px] bg-white opacity-80" />
            </div>
            <p className="font-sans text-[10px] text-white/65 truncate">
              Original sound – {username}
            </p>
          </div>
        </div>

        <style>{`@keyframes tiktok-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}
