"use client";

import { ThumbsUp, MessageCircle, Share2 } from "lucide-react";
import { Avatar, MediaSlider, Caption, EmptyMedia, type LayoutProps } from "./shared";

const ACTIONS = [
  { Icon: ThumbsUp, label: "Like" },
  { Icon: MessageCircle, label: "Comment" },
  { Icon: Share2, label: "Share" },
];

export default function FacebookLayout({ caption, uploadedMedia, username, avatarUrl }: LayoutProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Avatar url={avatarUrl} name={username} size={28} />
        <div className="flex-1 min-w-0">
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, color: "var(--color-off-white)" }}>{username}</p>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 9, color: "var(--color-muted3)" }}>Just now · 🌐</p>
        </div>
        <span style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--color-muted3)", letterSpacing: 1 }}>•••</span>
      </div>

      <Caption text={caption} lines={4} hashtagColor="#1877F2" />

      {uploadedMedia.length > 0
        ? <MediaSlider media={uploadedMedia} aspectRatio="1/1" borderRadius={4} />
        : <EmptyMedia />
      }

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 6 }}>
        <div className="flex items-center justify-between">
          {ACTIONS.map(({ Icon, label }) => (
            <button
              key={label}
              type="button"
              className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-white/5 transition-colors"
              style={{ color: "var(--color-muted3)", fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: 600 }}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
