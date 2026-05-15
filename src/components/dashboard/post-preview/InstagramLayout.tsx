"use client";

import { Heart, MessageCircle, Send, Bookmark } from "lucide-react";
import { Avatar, MediaSlider, Caption, EmptyMedia, type LayoutProps } from "./shared";

export default function InstagramLayout({ caption, uploadedMedia, username, avatarUrl }: LayoutProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Avatar url={avatarUrl} name={username} size={28} />
        <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, color: "var(--color-off-white)" }}>
          @{username}
        </span>
        <span style={{ marginLeft: "auto", fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--color-muted3)", letterSpacing: 1 }}>•••</span>
      </div>

      {uploadedMedia.length > 0 ? <MediaSlider media={uploadedMedia} aspectRatio="1/1" /> : <EmptyMedia />}

      <div className="flex items-center gap-3">
        <Heart size={17} color="var(--color-off-white)" />
        <MessageCircle size={17} color="var(--color-off-white)" />
        <Send size={15} color="var(--color-off-white)" style={{ transform: "rotate(-30deg)" }} />
        <Bookmark size={17} color="var(--color-off-white)" style={{ marginLeft: "auto" }} />
      </div>

      <Caption text={caption} username={username} hashtagColor="#3B8BFF" lines={3} />
    </div>
  );
}
