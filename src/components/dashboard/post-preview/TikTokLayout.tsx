"use client";

import { Heart, MessageCircle, Bookmark, Share2 } from "lucide-react";
import { isVideo, mediaSrc, VideoPlayer, Avatar, type LayoutProps } from "./shared";

const SIDEBAR_ACTIONS = [
  { Icon: Heart, label: "1.2K" },
  { Icon: MessageCircle, label: "89" },
  { Icon: Bookmark, label: "346" },
  { Icon: Share2, label: "Share" },
];

export default function TikTokLayout({ caption, uploadedMedia, username, avatarUrl }: LayoutProps) {
  const firstMedia = uploadedMedia[0];

  return (
    <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: "9/16", maxHeight: 380, background: "#000" }}>
      {firstMedia ? (
        isVideo(firstMedia) ? (
          <VideoPlayer src={firstMedia.path} />
        ) : (
          <img src={mediaSrc(firstMedia)} alt="" className="w-full h-full object-cover" />
        )
      ) : (
        <div className="w-full h-full flex items-center justify-center" style={{ background: "#111" }}>
          <span style={{ fontSize: 40 }}>🎵</span>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 h-2/5" style={{ background: "linear-gradient(to top,rgba(0,0,0,0.85),transparent)" }} />

      <div className="absolute right-2.5 bottom-16 flex flex-col items-center gap-3.5">
        <div className="flex flex-col items-center">
          <Avatar url={avatarUrl} name={username} size={32} />
          <div
            className="size-4 rounded-full flex items-center justify-center -mt-2 z-10"
            style={{ background: "#EE1D52", border: "1.5px solid #fff", fontSize: 9, color: "#fff", fontWeight: 700 }}
          >+</div>
        </div>
        {SIDEBAR_ACTIONS.map(({ Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-0.5">
            <Icon size={22} color="#fff" />
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 9, color: "#fff" }}>{label}</span>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 px-3 pb-3 pr-12">
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 700, color: "#fff", marginBottom: 2 }}>
          @{username}
        </p>
        <p style={{
          fontFamily: "var(--font-sans)", fontSize: 10, color: "rgba(255,255,255,0.9)", lineHeight: 1.45,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {caption || "Caption will appear here…"}
        </p>
        <div className="flex items-center gap-1.5 mt-1.5">
          <div className="size-3.5 rounded-full" style={{ background: "#EE1D52" }} />
          <span style={{ fontFamily: "var(--font-sans)", fontSize: 9, color: "rgba(255,255,255,0.7)" }}>
            Original sound – {username}
          </span>
        </div>
      </div>
    </div>
  );
}
