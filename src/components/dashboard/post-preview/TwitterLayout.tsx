"use client";

import { MessageCircle, Repeat2, Heart, BarChart2 } from "lucide-react";
import { Avatar, MediaSlider, Caption, type LayoutProps } from "./shared";

const ACTIONS = [
  { Icon: MessageCircle, name: "reply" },
  { Icon: Repeat2, name: "repost" },
  { Icon: Heart, name: "like" },
  { Icon: BarChart2, name: "analytics" },
];

export default function TwitterLayout({ caption, uploadedMedia, username, avatarUrl }: LayoutProps) {
  const handle = username.toLowerCase().replace(/\s+/g, "_");
  const displayText = caption.length > 280 ? caption.slice(0, 277) + "…" : caption;

  return (
    <div className="flex gap-2.5">
      <div className="shrink-0">
        <Avatar url={avatarUrl} name={username} size={32} />
      </div>
      <div className="flex flex-col gap-1.5 min-w-0 flex-1">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span style={{ fontFamily: "var(--font-sans)", fontSize: 11.5, fontWeight: 700, color: "var(--color-off-white)" }}>
            {username}
          </span>
          <span style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "var(--color-muted3)" }}>
            @{handle} · 1h
          </span>
        </div>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "var(--color-muted2)", lineHeight: 1.55, whiteSpace: "pre-line" }}>
          {displayText || <span style={{ color: "var(--color-placeholder)" }}>Caption will appear here…</span>}
        </p>
        {uploadedMedia.length > 0 && (
          <MediaSlider media={uploadedMedia} aspectRatio="16/9" borderRadius={8} />
        )}
        <div className="flex items-center gap-4 pt-1">
          {ACTIONS.map(({ Icon, name }) => (
            <button key={name} type="button" className="transition-colors hover:text-[#1D9BF0]" style={{ color: "var(--color-muted3)" }}>
              <Icon size={14} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
