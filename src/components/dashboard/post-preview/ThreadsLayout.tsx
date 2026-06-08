"use client";

import { Heart, MessageCircle, Repeat2, Send } from "lucide-react";
import { Avatar, MediaSlider, Caption, type LayoutProps } from "./shared";

const ACTIONS = [
  { Icon: Heart, name: "like" },
  { Icon: MessageCircle, name: "reply" },
  { Icon: Repeat2, name: "repost" },
  { Icon: Send, name: "share" },
];

export default function ThreadsLayout({
  caption,
  uploadedMedia,
  username,
  avatarUrl,
  expandable,
}: LayoutProps) {
  return (
    <div className="flex gap-2.5">
      <div className="flex flex-col items-center shrink-0">
        <Avatar url={avatarUrl} name={username} size={32} />
        {uploadedMedia.length > 0 && (
          <div className="flex-1 w-px mt-1.5 min-h-4 bg-white/12" />
        )}
      </div>
      <div className="flex flex-col gap-1.5 min-w-0 flex-1 pb-1">
        <div className="flex items-center gap-1.5">
          <span className="font-sans text-[11px] font-bold text-off-white">
            @{username}
          </span>
          <span className="font-sans text-[10px] text-muted3">· 1h</span>
        </div>
        <Caption
          text={caption}
          hashtagColor="#7B2FFF"
          expandable={expandable}
        />
        {uploadedMedia.length > 0 && (
          <MediaSlider
            media={uploadedMedia}
            aspectRatio="1/1"
            borderRadius={8}
          />
        )}
        <div className="flex items-center gap-3.5 pt-0.5">
          {ACTIONS.map(({ Icon, name }) => (
            <button
              key={name}
              type="button"
              className="text-muted3 hover:text-[#B78FFF] transition-colors"
            >
              <Icon size={14} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
