"use client";

import { Avatar, MediaSlider, Caption, type LayoutProps } from "./shared";

const ACTIONS = ["👍 Like", "💬 Comment", "↩ Repost", "↗ Send"];

export default function LinkedInLayout({
  caption,
  uploadedMedia,
  username,
  avatarUrl,
  expandable,
}: LayoutProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start gap-2">
        <Avatar url={avatarUrl} name={username} size={32} />
        <div className="flex-1 min-w-0">
          <p className="font-sans text-[11px] font-semibold text-off-white">
            {username}
          </p>
          <p className="font-sans text-[9px] text-muted3 leading-[1.4]">
            Your professional title · 1st
          </p>
          <p className="font-sans text-[9px] text-muted3">Just now · 🌐</p>
        </div>
        <button
          type="button"
          className="shrink-0 hover:opacity-80 transition-opacity font-sans text-[11px] font-bold text-[#0A66C2] mt-0.5"
        >
          + Follow
        </button>
      </div>

      <Caption text={caption} hashtagColor="#0A66C2" expandable={expandable} />

      {uploadedMedia.length > 0 && (
        <MediaSlider media={uploadedMedia} aspectRatio="1/1" borderRadius={0} />
      )}

      <div className="border-t border-border pt-1.5">
        <div className="flex items-center justify-around">
          {ACTIONS.map((label) => (
            <button
              key={label}
              type="button"
              className="px-1 py-1 rounded hover:bg-white/5 transition-colors text-muted3 font-sans text-[9px] font-semibold"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
