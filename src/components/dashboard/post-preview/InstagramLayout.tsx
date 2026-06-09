"use client";

import { Heart, MessageCircle, Repeat2, Send, Bookmark } from "lucide-react";
import {
  Avatar,
  MediaSlider,
  Caption,
  EmptyMedia,
  type LayoutProps,
} from "./shared";

export default function InstagramLayout({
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
        <span className="font-sans text-[11px] font-semibold text-off-white">
          @{username}
        </span>
      </div>

      {uploadedMedia.length > 0 ? (
        <MediaSlider media={uploadedMedia} aspectRatio="1/1" />
      ) : (
        <EmptyMedia />
      )}

      <div className="flex items-center gap-3">
        <Heart size={17} className="text-off-white" />
        <MessageCircle size={17} className="text-off-white" />
        <Repeat2 size={17} className="text-off-white" />
        <Send size={15} className="text-off-white -rotate-12" />
        <Bookmark size={17} className="text-off-white ml-auto" />
      </div>

      <Caption
        text={caption}
        username={username}
        hashtagColor="#3B8BFF"
        expandable={expandable}
      />
    </div>
  );
}
