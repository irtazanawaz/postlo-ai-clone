"use client";

import { useState } from "react";
import { Calendar, Pencil } from "lucide-react";
import Dialog from "@/components/ui/Dialog";
import { PLATFORM_META } from "./accountCards";
import PlatformLayout from "./post-preview/PlatformLayout";
import type { MediaItem } from "@/types/media";

const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
const DOC_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;

export interface PostViewPost {
  id: string;
  group: string;
  platform: string;
  accountName: string;
  accountPicture: string;
  media: string[];
  content: string;
  state: string;
  publishDate: string;
}

export interface PostViewDialogProps {
  open: boolean;
  onClose: () => void;
  post?: PostViewPost;
  loading?: boolean;
  onEdit?: (post: PostViewPost) => void;
}

const STATE_STYLES: Record<string, { label: string; color: string; bg: string }> = {
  PUBLISHED: { label: "Live", color: "#22D46B", bg: "rgba(34,212,107,0.12)" },
  QUEUE: { label: "Scheduled", color: "#3B8BFF", bg: "rgba(59,139,255,0.12)" },
  ERROR: { label: "Failed", color: "#EF4444", bg: "rgba(239,68,68,0.12)" },
  DRAFT: { label: "Draft", color: "#F59E0B", bg: "rgba(245,158,11,0.10)" },
};

function StateBadge({ state }: { state: string }) {
  const s = STATE_STYLES[state] ?? { label: state, color: "var(--color-muted3)", bg: "rgba(138,136,160,0.12)" };
  return (
    <span
      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.color}33` }}
    >
      {s.label}
    </span>
  );
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function mediaUrlToItem(url: string, index: number): MediaItem {
  return {
    id: `dialog-media-${index}`,
    path: url,
    alt: "",
    thumbnail: "",
    thumbnailTimestamp: 0,
    type: VIDEO_RE.test(url) ? "video" : DOC_RE.test(url) ? "document" : "image",
  };
}

export default function PostViewDialog({ open, onClose, post, loading, onEdit }: PostViewDialogProps) {
  const platformMeta = post ? PLATFORM_META[post.platform] : null;
  const platformLabel =
    platformMeta?.label ??
    (post ? post.platform.charAt(0).toUpperCase() + post.platform.slice(1) : "");
  const PlatformIcon = platformMeta?.Icon;

  const uploadedMedia: MediaItem[] = post?.media.map(mediaUrlToItem) ?? [];

  return (
    <Dialog open={open} onClose={onClose} title="Post View" maxWidth={500}>
      {loading || !post ? (
        <div className="flex items-center justify-center min-h-75">
          <div className="flex flex-col items-center gap-3">
            <div className="size-7 border-2 border-purple border-t-transparent rounded-full animate-spin" />
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--color-muted3)" }}>
              Loading post...
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-border" style={{ background: "var(--color-surface-800)" }}>
            <div
              className="px-4 py-3 flex items-center justify-between"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              <div className="flex items-center gap-2">
                {PlatformIcon && (
                  <div
                    className="flex items-center justify-center rounded-md"
                    style={{
                      width: 29, height: 29,
                      border: `1px solid ${platformMeta?.color}33`,
                      background: `${platformMeta?.color}15`,
                    }}
                  >
                    <PlatformIcon size={16} style={{ color: platformMeta?.color ?? "var(--color-off-white)" }} />
                  </div>
                )}
                <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "var(--color-off-white)" }}>
                  {platformLabel}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <StateBadge state={post.state} />
                {onEdit && (
                  <button
                    type="button"
                    onClick={() => { onClose(); onEdit(post); }}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg transition-opacity hover:opacity-80 cursor-pointer"
                    style={{
                      background: "color-mix(in srgb,var(--color-purple) 15%,transparent)",
                      border: "1px solid color-mix(in srgb,var(--color-purple) 35%,transparent)",
                      fontFamily: "var(--font-sans)",
                      fontSize: 11,
                      fontWeight: 600,
                      color: "var(--color-purple-soft)",
                    }}
                  >
                    <Pencil size={11} />
                    Edit
                  </button>
                )}
              </div>
            </div>

            <div className="p-4 flex flex-col gap-3">
              <PlatformLayout
                platformId={post.platform}
                caption={post.content}
                uploadedMedia={uploadedMedia}
                username={post.accountName}
                avatarUrl={post.accountPicture || null}
                accentColor={platformMeta?.color ?? "var(--color-purple)"}
                expandable
              />

              {post.publishDate && (
                <div className="flex items-center gap-1.5 pt-1" style={{ borderTop: "1px solid var(--color-border)" }}>
                  <Calendar size={12} color="var(--color-placeholder)" />
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "var(--color-placeholder)" }}>
                    {formatDate(post.publishDate)}
                  </span>
                </div>
              )}

            </div>
          </div>

        </div>
      )}
    </Dialog>
  );
}
