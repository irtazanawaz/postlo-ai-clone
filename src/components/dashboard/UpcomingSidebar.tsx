"use client";

import { Plus } from "lucide-react";
import { FaInstagram, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
import Empty from "@/components/ui/Empty";
import type { PostType } from "./ScheduleCalendar";

export type { PostType };

export interface UpcomingPost {
  id: string;
  dateLabel: string;
  platform: keyof typeof PLATFORM_ICON;
  title: string;
  type: PostType;
}

const BADGE_CFG: Record<
  PostType,
  { label: string; bg: string; color: string }
> = {
  scheduled: { label: "Scheduled", bg: "#3B8BFF1F", color: "#3B8BFF" },
  published: { label: "Published", bg: "#22D46B1F", color: "#22D46B" },
  error: { label: "Failed", bg: "#EF44441F", color: "#EF4444" },
  "ai-draft": { label: "AI Draft", bg: "#00D4C81A", color: "#00D4C8" },
  draft: { label: "Draft", bg: "var(--color-placeholder)33", color: "var(--color-muted3)" },
  "ai-video": { label: "AI Video", bg: "#00D4C81A", color: "#00D4C8" },
};

const PLATFORM_ICON: Record<string, string | React.ElementType> = {
  tiktok: "/icons/🎵.png",
  "ai-draft": "/icons/✨.png",
  ai: "/icons/✨.png",
  "ai-video": "/icons/🎬.png",
  instagram: FaInstagram,
  youtube: "/icons/🎬.png",
  linkedin: FaLinkedin,
  twitter: FaTwitter,
  facebook: FaFacebook,
  pinterest: "/icons/🎨.png",
  brand: "/icons/🏷️.png",
};

const UpcomingItem = ({ item }: { item: UpcomingPost }) => {
  const icon = PLATFORM_ICON[item.platform] ?? "/icons/✨.png";
  const badge = BADGE_CFG[item.type];
  const Icon = typeof icon !== "string" ? (icon as React.ElementType) : null;

  return (
    <div
      className="flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-(--hover-subtle)"
      style={{ borderBottom: "1px solid var(--color-border)" }}
    >
      <span
        className="shrink-0 pt-0.5"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 10,
          color: "var(--color-muted3)",
          minWidth: 85,
          lineHeight: 1.4,
        }}
      >
        {item.dateLabel}
      </span>

      {Icon ? (
        <Icon size={18} />
      ) : (
        <img
          src={icon as string}
          alt={item.platform}
          width={18}
          height={18}
          style={{ flexShrink: 0, marginTop: 2, objectFit: "contain" }}
        />
      )}

      {/* Title + badge */}
      <div className="flex-1 flex items-start justify-between gap-2">
        <p
          className="flex-1 line-clamp-3"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            fontWeight: 500,
            color: "var(--color-off-white)",
            lineHeight: 1.45,
          }}
        >
          {item.title}
        </p>
        <span
          className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold"
          style={{
            background: badge.bg,
            color: badge.color,
            fontFamily: "var(--font-sans)",
          }}
        >
          {badge.label}
        </span>
      </div>
    </div>
  );
};

interface UpcomingSidebarProps {
  posts: UpcomingPost[];
  onAdd?: () => void;
}

export default function UpcomingSidebar({
  posts,
  onAdd,
}: UpcomingSidebarProps) {
  return (
    <div
      className="shrink-0 w-full flex flex-col rounded-xl h-full overflow-y-auto"
      style={{ background: "var(--color-surface-800)" }}
    >
      <div
        className="flex items-center justify-end px-4 py-3 shrink-0"
        style={{ borderBottom: "1px solid var(--color-border)" }}
      >
        <button
          onClick={onAdd}
          className="flex items-center gap-1 px-2 py-1 rounded-lg cursor-pointer hover:bg-(--hover-subtle) transition-colors text-[11px] font-semibold"
          style={{ fontFamily: "var(--font-sans)", color: "var(--color-primary)" }}
        >
          <Plus size={11} /> Add
        </button>
      </div>

      <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {posts.length == 0 ? (
          <Empty
            title="No upcoming posts"
            description="Click + Add to schedule your first post."
            py="py-8"
          />
        ) : (
          posts.map((item) => <UpcomingItem key={item.id} item={item} />)
        )}
      </div>
    </div>
  );
}
