"use client";

import { Avatar, MediaSlider, Caption, type LayoutProps } from "./shared";

const ACTIONS = ["👍 Like", "💬 Comment", "↩ Repost", "↗ Send"];

export default function LinkedInLayout({ caption, uploadedMedia, username, avatarUrl, expandable }: LayoutProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start gap-2">
        <Avatar url={avatarUrl} name={username} size={32} />
        <div className="flex-1 min-w-0">
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, color: "var(--color-off-white)" }}>{username}</p>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 9, color: "var(--color-muted3)", lineHeight: 1.4 }}>
            Your professional title · 1st
          </p>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 9, color: "var(--color-muted3)" }}>Just now · 🌐</p>
        </div>
        <button
          type="button"
          className="shrink-0 hover:opacity-80 transition-opacity"
          style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 700, color: "#0A66C2", marginTop: 2 }}
        >
          + Follow
        </button>
      </div>

      <Caption text={caption} hashtagColor="#0A66C2" expandable={expandable} />

      {uploadedMedia.length > 0 && (
        <MediaSlider media={uploadedMedia} aspectRatio="1/1" borderRadius={0} />
      )}

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 6 }}>
        <div className="flex items-center justify-around">
          {ACTIONS.map((label) => (
            <button
              key={label}
              type="button"
              className="px-1 py-1 rounded hover:bg-white/5 transition-colors"
              style={{ color: "var(--color-muted3)", fontFamily: "var(--font-sans)", fontSize: 9, fontWeight: 600 }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
