"use client";

import { useEffect, useCallback, useRef, useState } from "react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";

const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
const DOC_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;

export interface MediaPreviewItem {
  previewUrl: string;
  name?: string;
}

interface MediaPreviewDialogProps {
  items: MediaPreviewItem[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
  onReorder?: (from: number, to: number) => void;
}

export default function MediaPreviewDialog({
  items,
  index,
  onClose,
  onChange,
  onReorder,
}: MediaPreviewDialogProps) {
  const total = items.length;
  const current = items[index];
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const hasMany = total > 1;
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const prev = useCallback(() => onChange(index - 1), [index, onChange]);
  const next = useCallback(() => onChange(index + 1), [index, onChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && !isFirst) prev();
      if (e.key === "ArrowRight" && !isLast) next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next, isFirst, isLast]);

  // Auto-advance every 3s (pause on last item)
  useEffect(() => {
    if (!hasMany || isLast) return;
    const timer = setTimeout(() => onChange(index + 1), 3000);
    return () => clearTimeout(timer);
  }, [index, hasMany, isLast, onChange]);

  // Scroll active thumb into view
  useEffect(() => {
    thumbRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [index]);

  if (!current) return null;

  const isVideo = VIDEO_RE.test(current.previewUrl);
  const isDoc = DOC_RE.test(current.previewUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3"
      style={{ background: "rgba(0,0,0,0.98)" }}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 size-9 flex items-center justify-center rounded-full cursor-pointer transition-opacity hover:opacity-80 z-10"
        style={{
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        <X size={16} color="white" />
      </button>

      {/* Main preview + arrows */}
      <div className="relative flex items-center justify-center w-full max-w-5xl px-16 flex-1 min-h-0">
        <div className="flex items-center justify-center w-full max-h-[72vh]">
          {isDoc ? (
            <div
              className="flex flex-col items-center gap-3 p-10 rounded-2xl"
              style={{
                background: "var(--color-surface-800)",
                border: "1px solid var(--color-border)",
              }}
            >
              <span className="text-6xl">
                {current.previewUrl.toLowerCase().includes(".pdf") ? "📄" : "📝"}
              </span>
              <span
                className="text-[14px] text-center max-w-55 break-all font-sans"
                style={{ color: "var(--color-off-white)" }}
              >
                {current.name ?? "Document"}
              </span>
            </div>
          ) : isVideo ? (
            <video
              src={current.previewUrl}
              className="max-w-full max-h-[72vh] rounded-xl"
              controls
              autoPlay
              playsInline
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={current.previewUrl}
              alt={current.name ?? ""}
              className="max-w-full max-h-[72vh] rounded-xl object-contain"
            />
          )}
        </div>

        {hasMany && (
          <button
            onClick={prev}
            disabled={isFirst}
            className="absolute left-3 size-8 flex items-center justify-center rounded-full cursor-pointer transition-opacity hover:opacity-80 z-10 disabled:pointer-events-none"
            style={{
              background: isFirst ? "var(--color-dark4)" : "var(--color-primary)",
            }}
          >
            <ArrowLeft size={13} color={isFirst ? "var(--color-muted3)" : "var(--color-on-primary)"} />
          </button>
        )}

        {hasMany && (
          <button
            onClick={next}
            disabled={isLast}
            className="absolute right-3 size-8 flex items-center justify-center rounded-full cursor-pointer transition-opacity hover:opacity-80 z-10 disabled:pointer-events-none"
            style={{
              background: isLast ? "var(--color-dark4)" : "var(--color-primary)",
            }}
          >
            <ArrowRight size={13} color={isLast ? "var(--color-muted3)" : "var(--color-on-primary)"} />
          </button>
        )}
      </div>

      {hasMany && (
        <>
          {/* Dot indicators */}
          <div className="flex items-center gap-1">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onChange(i)}
                className="rounded-full transition-all cursor-pointer"
                style={{
                  width: i === index ? 7 : 5,
                  height: i === index ? 7 : 5,
                  background:
                    i === index ? "var(--color-primary)" : "var(--color-muted3)",
                }}
              />
            ))}
          </div>

          {/* Thumbnail filmstrip — drag to reorder when onReorder is provided */}
          <div
            className="flex items-center gap-2 py-5 px-4 overflow-x-auto max-w-full"
            style={{ scrollbarWidth: "none" }}
          >
            {items.map((item, i) => {
              const thumbIsVideo = VIDEO_RE.test(item.previewUrl);
              const thumbIsDoc = DOC_RE.test(item.previewUrl);
              const isDragging = dragIndex === i;
              const isDropTarget = dragOverIndex === i && dragIndex !== null && dragIndex !== i;
              return (
                <button
                  key={i}
                  ref={(el) => { thumbRefs.current[i] = el; }}
                  draggable={!!onReorder}
                  onClick={() => onChange(i)}
                  onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = "move";
                    setDragIndex(i);
                  }}
                  onDragOver={(e) => {
                    if (dragIndex === null || !onReorder) return;
                    e.preventDefault();
                    e.dataTransfer.dropEffect = "move";
                    if (dragOverIndex !== i) setDragOverIndex(i);
                  }}
                  onDragLeave={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragOverIndex(null);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragIndex !== null && dragIndex !== i) onReorder?.(dragIndex, i);
                    setDragIndex(null);
                    setDragOverIndex(null);
                  }}
                  onDragEnd={() => {
                    setDragIndex(null);
                    setDragOverIndex(null);
                  }}
                  className="shrink-0 rounded-lg overflow-hidden transition-all"
                  style={{
                    width: 56,
                    height: 56,
                    border: i === index
                      ? "2px solid var(--color-primary)"
                      : "1px solid rgba(255,255,255,0.12)",
                    opacity: isDragging ? 0.4 : i === index ? 1 : 0.45,
                    cursor: onReorder ? (isDragging ? "grabbing" : "grab") : "pointer",
                    boxShadow: isDropTarget ? "0 0 0 2px var(--color-primary)" : undefined,
                    userSelect: "none",
                  }}
                >
                  {thumbIsDoc ? (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{ background: "var(--color-surface-800)" }}
                    >
                      <span className="text-[18px]">📄</span>
                    </div>
                  ) : thumbIsVideo ? (
                    <video
                      src={item.previewUrl}
                      className="w-full h-full object-cover"
                      muted
                      preload="metadata"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.previewUrl}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
