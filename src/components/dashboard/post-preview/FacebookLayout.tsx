"use client";

import { ThumbsUp, MessageCircle, Share2 } from "lucide-react";
import {
  Avatar,
  MediaSlider,
  Caption,
  EmptyMedia,
  type LayoutProps,
} from "./shared";

const ACTIONS = [
  { Icon: ThumbsUp, label: "Like" },
  { Icon: MessageCircle, label: "Comment" },
  { Icon: Share2, label: "Share" },
];

export default function FacebookLayout({
  caption,
  uploadedMedia,
  username,
  avatarUrl,
  expandable,
}: LayoutProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Avatar url={avatarUrl} name={username} size={28} />
        <div className="flex-1 min-w-0">
          <p className="font-sans text-[11px] font-semibold text-off-white">
            {username}
          </p>
          <p className="font-sans text-[9px] text-muted3">Just now · 🌐</p>
        </div>
      </div>

      <Caption text={caption} hashtagColor="#1877F2" expandable={expandable} />

      {uploadedMedia.length > 0 ? (
        <MediaSlider media={uploadedMedia} aspectRatio="1/1" borderRadius={4} />
      ) : (
        <EmptyMedia />
      )}

      <div className="border-t border-border pt-1.5">
        <div className="flex items-center justify-between">
          {ACTIONS.map(({ Icon, label }) => (
            <button
              key={label}
              type="button"
              className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-white/5 transition-colors text-muted3 font-sans text-[10px] font-semibold"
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
