"use client";

import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";
import { useApiQuery } from "@/lib/api/useApi";
import { galleryUrl, type GalleryResponse } from "@/lib/api";
import { DOC_RE } from "@/components/dashboard/DocPreview";
import type { GalleryItem } from "@/services/aiImage";
import type { MediaItem } from "@/types/media";

type FilterKey = "all" | "image" | "video" | "document";

const TABS: { key: FilterKey; icon: string; label: string }[] = [
  { key: "all", icon: "🗂️", label: "All" },
  { key: "image", icon: "🎨", label: "Images" },
  { key: "video", icon: "🎬", label: "Videos" },
  { key: "document", icon: "📄", label: "Files" },
];

const BADGE: Record<"image" | "video" | "document", { label: string; color: string }> = {
  image: { label: "IMG", color: "var(--color-primary)" },
  video: { label: "VID", color: "var(--color-primary)" },
  document: { label: "DOC", color: "var(--color-primary)" },
};

const EMPTY: Record<FilterKey, { icon: string; title: string; desc: string }> = {
  all: { icon: "🖼️", title: "Your gallery is empty", desc: "Generate images or videos to see them here." },
  image: { icon: "🎨", title: "No images yet", desc: "Head to the Image Studio to generate your first image." },
  video: { icon: "🎬", title: "No videos yet", desc: "Visit the Video Generator to create your first clip." },
  document: { icon: "📄", title: "No files yet", desc: "Upload documents when creating a post." },
};

const PAGE_LIMIT = 10;
const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;

function isDocItem(item: GalleryItem) {
  return (
    item.type === "document" ||
    DOC_RE.test(item.path ?? "") ||
    DOC_RE.test(item.name ?? "")
  );
}

function toMediaItem(item: GalleryItem): MediaItem {
  return {
    id: item.id,
    path: item.path,
    alt: item.alt ?? item.name,
    thumbnail: item.thumbnail ?? item.path,
    thumbnailTimestamp: 0,
    type: item.type,
  };
}

function GridItem({
  item,
  selected,
  disabled,
  onToggle,
}: {
  item: GalleryItem;
  selected: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  const isDoc = DOC_RE.test(item.path ?? "") || DOC_RE.test(item.name ?? "");
  const isVideo =
    !isDoc &&
    (item.type === "video" ||
      VIDEO_RE.test(item.path ?? "") ||
      VIDEO_RE.test(item.name ?? ""));
  const mediaType = isDoc ? "document" : isVideo ? "video" : "image";
  const badge = BADGE[mediaType];

  return (
    <div
      onClick={disabled ? undefined : onToggle}
      className={`group relative rounded-xl my-1 overflow-hidden transition-all duration-150 ${
        disabled
          ? "opacity-40 cursor-not-allowed"
          : "cursor-pointer hover:brightness-110"
      }`}
      style={{
        aspectRatio: "1 / 1",
        background: "var(--color-dark3)",
        outline: selected
          ? "2.5px solid var(--color-primary)"
          : "2.5px solid transparent",
        outlineOffset: -1,
        boxShadow: selected
          ? "0 0 0 1px color-mix(in srgb,var(--color-primary) 35%,transparent), 0 4px 20px color-mix(in srgb,var(--color-primary) 20%,transparent)"
          : "none",
      }}
    >
      {/* Thumbnail */}
      {isDoc ? (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-2"
          style={{ background: "var(--color-surface-800)" }}
        >
          <span className="text-3xl">
            {(item.name ?? "").toLowerCase().includes(".pdf") ? "📄" : "📝"}
          </span>
          <span
            className="text-[9px] text-center leading-tight line-clamp-2 w-full"
            style={{ color: "var(--color-muted3)", fontFamily: "var(--font-sans)" }}
          >
            {item.name}
          </span>
        </div>
      ) : isVideo ? (
        <>
          <video
            src={item.path}
            poster={item.thumbnail ?? undefined}
            className="absolute inset-0 w-full h-full object-cover"
            preload="metadata"
            muted
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: 30,
                height: 30,
                background: "rgba(0,0,0,0.55)",
                backdropFilter: "blur(4px)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="#fff">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </div>
          </div>
        </>
      ) : (
        <img
          src={item.thumbnail ?? item.path}
          alt={item.alt ?? item.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      <span
        className="absolute top-2 left-2 z-10 rounded-md px-1.5 py-0.5 text-[8px] font-bold tracking-wide"
        style={{
          background: badge.color,
          color: "var(--color-on-primary)",
          fontFamily: "var(--font-sans)",
        }}
      >
        {badge.label}
      </span>

      {/* Selection overlay */}
      {selected && (
        <div
          className="absolute inset-0"
          style={{ background: "color-mix(in srgb,var(--color-primary) 28%,transparent)" }}
        />
      )}

      {/* Checkmark — top right, visible on hover or when selected */}
      <div
        className={`absolute top-2 right-2 z-10 flex items-center justify-center rounded-full transition-all duration-150 ${
          selected
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-75"
        }`}
        style={{
          width: 20,
          height: 20,
          background: selected ? "var(--color-primary)" : "rgba(0,0,0,0.5)",
          border: selected ? "none" : "1.5px solid rgba(255,255,255,0.65)",
          backdropFilter: selected ? "none" : "blur(2px)",
        }}
      >
        {selected && <Check size={11} color="var(--color-on-primary)" strokeWidth={3} />}
      </div>
    </div>
  );
}

interface MediaPickerDialogProps {
  open: boolean;
  onClose: () => void;
  onSelect: (items: MediaItem[]) => void;
  maxSelect?: number;
}

export default function MediaPickerDialog({
  open,
  onClose,
  onSelect,
  maxSelect = 8,
}: MediaPickerDialogProps) {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selected, setSelected] = useState<Map<string, GalleryItem>>(
    new Map(),
  );

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setPage(1);
  }, [filter]);

  useEffect(() => {
    if (open) {
      setSelected(new Map());
      setPage(1);
      setFilter("all");
    }
  }, [open]);

  const { data, isLoading } = useApiQuery<GalleryResponse>(
    open ? galleryUrl(page, { limit: PAGE_LIMIT, type: filter }) : null,
    undefined,
    { keepPreviousData: true },
  );

  const results = data?.results ?? [];
  const items =
    filter === "all"
      ? results.filter(
          (i) =>
            i.type !== "document" &&
            !DOC_RE.test(i.path ?? "") &&
            !DOC_RE.test(i.name ?? ""),
        )
      : results;
  const totalPages = data?.pages ?? 1;

  const limitReached = selected.size >= maxSelect;

  const selectedValues = [...selected.values()];
  const selectionHasDoc = selectedValues.some(isDocItem);
  const selectionHasMedia = selectedValues.some((i) => !isDocItem(i));

  const toggleItem = (item: GalleryItem) => {
    setSelected((prev) => {
      if (prev.has(item.id)) {
        const next = new Map(prev);
        next.delete(item.id);
        return next;
      }
      if (prev.size >= maxSelect) return prev;
      const thisIsDoc = isDocItem(item);
      const vals = [...prev.values()];
      if (thisIsDoc && vals.some((i) => !isDocItem(i))) return prev;
      if (!thisIsDoc && vals.some(isDocItem)) return prev;
      const next = new Map(prev);
      next.set(item.id, item);
      return next;
    });
  };

  const handleConfirm = () => {
    onSelect([...selected.values()].map(toMediaItem));
    onClose();
  };

  if (!open) return null;

  const empty = EMPTY[filter];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative flex flex-col w-full rounded-2xl overflow-hidden"
        style={{
          background: "var(--color-dark3)",
          border: "1px solid var(--color-input-border)",
          maxWidth: 880,
          maxHeight: "94vh",
          boxShadow: "var(--shadow-popover), 0 0 0 1px var(--color-border)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 shrink-0"
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center rounded-xl shrink-0"
              style={{
                width: 36,
                height: 36,
                background: "color-mix(in srgb,var(--color-primary) 15%,transparent)",
                border: "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
              }}
            >
              <span style={{ fontSize: 16 }}>🗂️</span>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 700,
                  fontSize: 14,
                  color: "var(--color-off-white)",
                }}
              >
                Media Gallery
              </p>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 11,
                  color: "var(--color-muted3)",
                  marginTop: 1,
                }}
              >
                Select media to add to your post
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {selected.size > 0 && (
              <span
                className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                style={{
                  background: "color-mix(in srgb,var(--color-primary) 18%,transparent)",
                  color: "var(--color-primary-soft)",
                  border: "1px solid color-mix(in srgb,var(--color-primary) 35%,transparent)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                {selected.size} selected
              </span>
            )}
            <button
              onClick={onClose}
              className="flex items-center justify-center rounded-lg hover:bg-(--hover-subtle) transition-colors"
              style={{ width: 30, height: 30, color: "var(--color-muted3)" }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-5 pt-3.5 pb-3 shrink-0">
          <div
            className="flex items-center gap-1 rounded-[11px] p-1 w-full"
            style={{ background: "var(--color-surface-800)", border: "1px solid var(--color-border)" }}
          >
            {TABS.map((tab) => {
              const isActive = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className="flex flex-1 items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-[12px] font-semibold cursor-pointer transition-all whitespace-nowrap"
                  style={{
                    fontFamily: "var(--font-sans)",
                    background: isActive ? "var(--color-primary)" : "transparent",
                    color: isActive ? "var(--color-on-primary)" : "var(--color-muted3)",
                  }}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto px-5 pb-4">
          {isLoading ? (
            <div className="grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-5">
              {Array.from({ length: 15 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl animate-pulse"
                  style={{ aspectRatio: "1/1", background: "var(--color-surface-800)" }}
                />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <span style={{ fontSize: 40 }}>{empty.icon}</span>
              <div className="text-center">
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--color-off-white)",
                    marginBottom: 4,
                  }}
                >
                  {empty.title}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 12,
                    color: "var(--color-placeholder)",
                  }}
                >
                  {empty.desc}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-3 grid-cols-3 sm:grid-cols-4 md:grid-cols-5">
              {items.map((item) => (
                <GridItem
                  key={item.id}
                  item={item}
                  selected={selected.has(item.id)}
                  disabled={
                    !selected.has(item.id) &&
                    (limitReached ||
                      (selectionHasMedia && isDocItem(item)) ||
                      (selectionHasDoc && !isDocItem(item)))
                  }
                  onToggle={() => toggleItem(item)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between gap-4 px-5 py-3 shrink-0"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          {/* Inline pagination */}
          <div className="flex items-center gap-1.5">
            {totalPages > 1 && (
              <>
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:bg-(--hover-subtle)"
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: "var(--color-muted3)",
                    border: "1px solid var(--color-input-border)",
                  }}
                >
                  ← Prev
                </button>
                <span
                  className="px-2 text-[12px]"
                  style={{ color: "var(--color-placeholder)", fontFamily: "var(--font-sans)" }}
                >
                  {page} / {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:bg-(--hover-subtle)"
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: "var(--color-muted3)",
                    border: "1px solid var(--color-input-border)",
                  }}
                >
                  Next →
                </button>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {selected.size > 0 && (
              <button
                onClick={() => setSelected(new Map())}
                className="px-3 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer hover:bg-(--hover-subtle) transition-all"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: "var(--color-muted3)",
                  border: "1px solid var(--color-input-border)",
                }}
              >
                Clear
              </button>
            )}
            {limitReached ? (
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#F59E0B" }}>
                Max {maxSelect} reached
              </span>
            ) : (selectionHasMedia || selectionHasDoc) ? (
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#F59E0B" }}>
                {selectionHasMedia ? "Can't mix with documents" : "Can't mix with images/videos"}
              </span>
            ) : null}
            <button
              onClick={handleConfirm}
              disabled={selected.size === 0}
              className="px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer transition-all hover:opacity-90 disabled:opacity-35 disabled:cursor-not-allowed"
              style={{
                fontFamily: "var(--font-sans)",
                background:
                  selected.size > 0
                    ? "linear-gradient(135deg,var(--color-primary) 0%,var(--color-primary-soft) 100%)"
                    : "var(--color-input-bg)",
                color: selected.size > 0 ? "#fff" : "var(--color-placeholder)",
                boxShadow:
                  selected.size > 0
                    ? "0 2px 16px color-mix(in srgb,var(--color-primary) 40%,transparent)"
                    : "none",
              }}
            >
              {selected.size > 0
                ? `Use Selected (${selected.size})`
                : "Use Selected"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
