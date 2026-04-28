"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Plus, X, Loader } from "lucide-react";
import toast from "react-hot-toast";
import { uploadMedia } from "@/services/media";
import { ApiError } from "@/lib/api";
import type { MediaItem } from "@/types/media";

interface FileEntry {
  file?: File;
  previewUrl: string;
  status: "uploading" | "done" | "error";
  mediaItem?: MediaItem;
  progress: number;
}

export interface MediaUploaderProps {
  onMediaChange?: (media: MediaItem[]) => void;
  onUploadStateChange?: (isUploading: boolean) => void;
  initialMedia?: MediaItem[];
}

const MAX_MEDIA = 8;
const MAX_VISIBLE = 5;
const VIDEO_URL_RE = /\.(mp4|mov|webm)(\?|$)/i;
const ALLOWED_EXT_RE = /\.(jpe?g|png|gif|webp|bmp|mp4|mov|webm)$/i;
const ALLOWED_FORMATS = "JPG, JPEG, PNG, GIF, WebP, MP4, MOV, WebM";

const AI_ACTIONS = [
  { type: "image" as const, route: "/ai-image-studio", src: "/icons/🖼️.png", alt: "Image" },
  { type: "video" as const, route: "/ai-video-generator", src: "/icons/🎬.png", alt: "Video" },
];

function isVideoEntry(file: File | undefined, previewUrl: string) {
  return file?.type?.startsWith("video/") || VIDEO_URL_RE.test(previewUrl);
}

function toInitialEntries(media: MediaItem[]): FileEntry[] {
  return media.map(item => ({
    previewUrl: item.path,
    status: "done" as const,
    mediaItem: item,
    progress: 100,
  }));
}

export default function MediaUploader({ onMediaChange, onUploadStateChange, initialMedia }: MediaUploaderProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const filesRef = useRef<FileEntry[]>([]);

  const [files, setFiles] = useState<FileEntry[]>(() => toInitialEntries(initialMedia ?? []));
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [galleryHovered, setGalleryHovered] = useState(false);

  const onMediaChangeRef = useRef(onMediaChange);
  const onUploadStateChangeRef = useRef(onUploadStateChange);
  onMediaChangeRef.current = onMediaChange;
  onUploadStateChangeRef.current = onUploadStateChange;

  useEffect(() => {
    filesRef.current = files;
    onMediaChangeRef.current?.(
      files.filter(f => f.status === "done" && f.mediaItem).map(f => f.mediaItem as MediaItem)
    );
    onUploadStateChangeRef.current?.(files.some(f => f.status === "uploading"));
  }, [files]);

  useEffect(() => {
    return () => {
      filesRef.current.forEach(f => {
        if (f.previewUrl.startsWith("blob:")) URL.revokeObjectURL(f.previewUrl);
      });
    };
  }, []);

  const updateEntry = useCallback((previewUrl: string, patch: Partial<FileEntry>) => {
    setFiles(prev => prev.map(f => f.previewUrl === previewUrl ? { ...f, ...patch } as FileEntry : f));
  }, []);

  const removeFile = useCallback((index: number) => {
    setFiles(prev => {
      const entry = prev[index];
      if (entry.previewUrl.startsWith("blob:")) URL.revokeObjectURL(entry.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    if (!selected.length) return;
    e.target.value = "";
    const currentCount = filesRef.current.length;
    if (currentCount >= MAX_MEDIA) {
      toast.error(`You can upload a maximum of ${MAX_MEDIA} media files.`);
      return;
    }

    const invalid = selected.filter(f => !ALLOWED_EXT_RE.test(f.name));
    if (invalid.length > 0) {
      toast.error(`Unsupported file type: "${invalid[0].name}". Allowed formats: ${ALLOWED_FORMATS}.`);
      return;
    }

    const remaining = MAX_MEDIA - currentCount;
    const accepted = selected.slice(0, remaining);
    if (accepted.length < selected.length) {
      toast.error(`Only ${remaining} more file${remaining === 1 ? "" : "s"} can be added (max ${MAX_MEDIA}).`);
    }

    const newEntries: FileEntry[] = accepted.map(file => ({
      file,
      previewUrl: URL.createObjectURL(file),
      status: "uploading" as const,
      progress: 0,
    }));
    setFiles(prev => [...prev, ...newEntries]);

    for (const entry of newEntries) {
      if (!entry.file) continue;
      try {
        const mediaItem = await uploadMedia(entry.file, progress => updateEntry(entry.previewUrl, { progress }));
        updateEntry(entry.previewUrl, { status: "done", mediaItem, progress: 100 });
      } catch (err) {
        updateEntry(entry.previewUrl, { status: "error", progress: 0 });
        const isExtensionError = err instanceof ApiError && /extension|file.*(type|format)/i.test(err.message);
        toast.error(
          isExtensionError
            ? `"${entry.file.name}" has an unsupported format. Allowed: ${ALLOWED_FORMATS}.`
            : `Failed to upload "${entry.file.name}". Please remove it and try again.`
        );
      }
    }
  }, [updateEntry]);

  const showFiles = files.length > MAX_VISIBLE ? files.slice(0, MAX_VISIBLE - 1) : files;
  const overflowFile = files.length > MAX_VISIBLE ? files[MAX_VISIBLE - 1] : null;
  const overflowCount = files.length > MAX_VISIBLE ? files.length - (MAX_VISIBLE - 1) : 0;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {AI_ACTIONS.map(({ type, route, src, alt }) => (
        <div
          key={type}
          onClick={() => router.push(route)}
          className="relative size-15 rounded-[10px] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-80"
          style={{
            background:
              type === "image"
                ? "linear-gradient(135deg,rgba(123,47,255,0.25) 0%,rgba(255,107,74,0.2) 100%)"
                : "linear-gradient(135deg,rgba(0,212,200,0.2) 0%,rgba(59,139,255,0.2) 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
            padding: "14px 0px 12px",
          }}
        >
          <Image src={src} alt={alt} width={23} height={23} />
          <span
            className="absolute bottom-0.5 right-0.5 text-[8px] font-bold"
            style={{ background: "rgba(0,212,200,0.85)", borderRadius: 3, padding: "1px 4px", color: "#0A0A0F" }}
          >
            AI
          </span>
        </div>
      ))}
      <div
        className="relative"
        onMouseEnter={() => setGalleryHovered(true)}
        onMouseLeave={() => setGalleryHovered(false)}
      >
        <button
          onClick={() => router.push("/ai-media-gallery")}
          className="size-15 rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-white/5"
          style={{ border: "1px dashed #FFFFFF0F", color: "#8A88A0" }}
        >
          📂
        </button>
        <span
          className="pointer-events-none absolute top-full mt-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md p-1 text-[11px] font-medium z-50 transition-opacity duration-150"
          style={{ background: "#2E2C45", border: "1px solid rgba(255,255,255,0.08)", color: "#f0eef8", opacity: galleryHovered ? 1 : 0 }}
        >
          Open Gallery
        </span>
      </div>
      {showFiles.map(({ file, previewUrl, status, progress }, i) => (
        <div
          key={previewUrl}
          className="relative shrink-0 cursor-pointer"
          style={{ width: 60, height: 60 }}
          onMouseEnter={() => setHoveredIndex(i)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Image/video clipped independently so the X button is not clipped */}
          <div
            className="w-full h-full rounded-[10px] overflow-hidden"
            style={{ border: `1px solid ${status === "error" ? "rgba(220,50,50,0.5)" : "rgba(255,255,255,0.1)"}` }}
          >
            {isVideoEntry(file, previewUrl) ? (
              <video src={previewUrl} className="w-full h-full object-cover" muted preload="metadata" />
            ) : (
              <img src={previewUrl} alt={file?.name ?? ""} className="w-full h-full object-cover" />
            )}

            {status === "uploading" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1" style={{ background: "rgba(0,0,0,0.6)" }}>
                <Loader size={14} color="#B78FFF" className="animate-spin" />
                <span style={{ fontSize: 9, color: "#B78FFF", fontFamily: "var(--font-sans)" }}>{progress}%</span>
              </div>
            )}

            {status === "error" && hoveredIndex !== i && (
              <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.6)" }}>
                <span style={{ fontSize: 9, color: "#FF4C51", fontFamily: "var(--font-sans)" }}>Failed</span>
              </div>
            )}
          </div>

          {status !== "uploading" && hoveredIndex === i && (
            <button
              onClick={e => { e.stopPropagation(); removeFile(i); }}
              className="absolute z-10 -top-1 -right-1 size-5 rounded-full flex items-center justify-center cursor-pointer"
              style={{ background: "rgba(220,50,50,0.9)" }}
            >
              <X size={10} color="#fff" />
            </button>
          )}
        </div>
      ))}

      {overflowFile && (
        <div
          className="relative shrink-0 rounded-[10px] overflow-hidden"
          style={{ width: 60, height: 60, border: "1px solid rgba(255,255,255,0.1)" }}
        >
          {isVideoEntry(overflowFile.file, overflowFile.previewUrl) ? (
            <video src={overflowFile.previewUrl} className="w-full h-full object-cover" muted />
          ) : (
            <img src={overflowFile.previewUrl} className="w-full h-full object-cover" />
          )}
          <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
            <span style={{ fontSize: 14, fontWeight: 400, color: "#fff", fontFamily: "var(--font-sans)" }}>
              +{overflowCount}
            </span>
          </div>
        </div>
      )}

      <input ref={fileInputRef} type="file" accept="image/*,video/*" multiple className="hidden" onChange={handleFileChange} />

      <button
        onClick={() => fileInputRef.current?.click()}
        className="size-15 rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-white/5"
        style={{ border: "1px dashed #FFFFFF0F", color: "#8A88A0" }}
      >
        <Plus size={18} />
      </button>


    </div>
  );
}
