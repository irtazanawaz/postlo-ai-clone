"use client";

import {
  Avatar,
  MediaSlider,
  Caption,
  EmptyMedia,
  type LayoutProps,
} from "./shared";

export default function GenericLayout({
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
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            fontWeight: 600,
            color: "var(--color-off-white)",
          }}
        >
          @{username}
        </span>
      </div>
      {uploadedMedia.length > 0 ? (
        <MediaSlider media={uploadedMedia} aspectRatio="1/1" />
      ) : (
        <EmptyMedia />
      )}
      <Caption text={caption} username={username} expandable={expandable} />
    </div>
  );
}
