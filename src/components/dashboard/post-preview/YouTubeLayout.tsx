"use client";

import {
  isVideo,
  mediaSrc,
  VideoPlayer,
  Avatar,
  type LayoutProps,
} from "./shared";

export default function YouTubeLayout({
  caption,
  uploadedMedia,
  username,
  avatarUrl,
}: LayoutProps) {
  const firstMedia = uploadedMedia[0];
  const title =
    caption
      .replace(/<[^>]+>/g, "")
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l.length > 0) ?? "Video Title";

  return (
    <div className="flex flex-col gap-2">
      <div className="relative w-full overflow-hidden rounded-lg aspect-video bg-[#0A0A0A]">
        {firstMedia ? (
          isVideo(firstMedia) ? (
            <VideoPlayer src={firstMedia.path} />
          ) : (
            <img
              src={mediaSrc(firstMedia)}
              alt=""
              className="w-full h-full object-cover"
            />
          )
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-[32px]">▶️</span>
          </div>
        )}
        <span className="absolute bottom-1.5 right-1.5 px-1 py-0.5 rounded text-[9px] font-bold bg-black/85 text-white font-sans">
          0:00
        </span>
      </div>

      <div className="flex gap-2 items-start">
        <Avatar url={avatarUrl} name={username} size={28} />
        <div className="flex-1 min-w-0">
          <p className="line-clamp-2 font-sans text-[11px] font-semibold text-off-white leading-[1.4]">
            {title.slice(0, 80)}
          </p>
          <p className="mt-0.5 font-sans text-[9.5px] text-muted3">
            {username} · 0 views · Just now
          </p>
        </div>
      </div>
    </div>
  );
}
