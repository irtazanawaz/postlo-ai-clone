"use client";

import { useState, useRef, useEffect } from "react";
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
const VIDEO_URL_RE    = /\.(mp4|mov|webm)(\?|$)/i;
const ALLOWED_EXT_RE  = /\.(jpe?g|png|gif|webp|bmp|mp4|mov|webm)$/i;
const ALLOWED_FORMATS = "JPG, JPEG, PNG, GIF, WebP, MP4, MOV, WebM";

const AI_MEDIA_ITEMS = [
  { type: "image" as const, route: "/ai-image-studio",    src: "/icons/🖼️.png", alt: "Image" },
  { type: "video" as const, route: "/ai-video-generator", src: "/icons/🎬.png", alt: "Video" },
];

export default function MediaUploader({ onMediaChange, onUploadStateChange, initialMedia }: MediaUploaderProps) {
  const router      = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<FileEntry[]>(() =>
    (initialMedia ?? []).map((item) => ({ previewUrl: item.path, status: "done" as const, mediaItem: item, progress: 100 }))
  );
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [galleryHovered, setGalleryHovered] = useState(false);
  const filesRef = useRef<FileEntry[]>([]);

  useEffect(() => {
    return () => { filesRef.current.forEach((f) => { if (f.previewUrl.startsWith("blob:")) URL.revokeObjectURL(f.previewUrl); }); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Notify parent whenever files list changes — outside state updater to avoid StrictMode double-fire
  const onMediaChangeRef = useRef(onMediaChange);
  onMediaChangeRef.current = onMediaChange;
  const onUploadStateChangeRef = useRef(onUploadStateChange);
  onUploadStateChangeRef.current = onUploadStateChange;

  useEffect(() => {
    filesRef.current = files;
    onMediaChangeRef.current?.(
      files
        .filter((f) => f.status === "done" && Boolean(f.mediaItem))
        .map((f) => f.mediaItem as MediaItem)
    );
    onUploadStateChangeRef.current?.(files.some((f) => f.status === "uploading"));
  }, [files]);

  function updateEntry(previewUrl: string, patch: Partial<FileEntry>) {
    setFiles((prev) => prev.map((f) => f.previewUrl === previewUrl ? { ...f, ...patch } as FileEntry : f));
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files ?? []);
    if (!selected.length) return;
    e.target.value = "";

    const invalid = selected.filter(f => !ALLOWED_EXT_RE.test(f.name));
    if (invalid.length > 0) {
      toast.error(`Unsupported file type: "${invalid[0].name}". Allowed formats: ${ALLOWED_FORMATS}.`);
      return;
    }

    const newEntries: FileEntry[] = selected.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
      status: "uploading" as const,
      progress: 0,
    }));

    setFiles((prev) => [...prev, ...newEntries]);

    for (const entry of newEntries) {
      if (!entry.file) continue;
      try {
        const mediaItem = await uploadMedia(entry.file, (progress) => {
          updateEntry(entry.previewUrl, { progress });
        });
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
  }

  function removeFile(index: number) {
    setFiles((prev) => {
      const entry = prev[index];
      if (entry.previewUrl.startsWith("blob:")) URL.revokeObjectURL(entry.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {AI_MEDIA_ITEMS.map(({ type, route, src, alt }) => (
        <div key={type} onClick={() => router.push(route)}
          className="relative size-15 rounded-[10px] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-80"
          style={{
            background: type === "image"
              ? "linear-gradient(135deg,rgba(123,47,255,0.25) 0%,rgba(255,107,74,0.2) 100%)"
              : "linear-gradient(135deg,rgba(0,212,200,0.2) 0%,rgba(59,139,255,0.2) 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
            padding: "14px 0px 12px",
          }}>
          <Image src={src} alt={alt} width={23} height={23} />
          <span className="absolute bottom-0.5 right-0.5 text-[8px] font-bold"
            style={{ background: "rgba(0,212,200,0.85)", borderRadius: 3, padding: "1px 4px", color: "#0A0A0F" }}>
            AI
          </span>
        </div>
      ))}

      {files.map(({ file, previewUrl, status, progress }, i) => {
        const isVideo = file?.type?.startsWith("video/") || VIDEO_URL_RE.test(previewUrl);
        return (
        <div key={previewUrl}
          className="relative shrink-0 rounded-[10px] overflow-hidden cursor-pointer"
          style={{ width: 60, height: 60, border: `1px solid ${status === "error" ? "rgba(220,50,50,0.5)" : "rgba(255,255,255,0.1)"}` }}
          onMouseEnter={() => setHoveredIndex(i)}
          onMouseLeave={() => setHoveredIndex(null)}>
          {isVideo ? (
            <video src={previewUrl} className="w-full h-full object-cover" muted preload="metadata" />
          ) : (
            <img src={previewUrl} alt={file?.name ?? ""} className="w-full h-full object-cover" />
          )}

          {status === "uploading" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1"
              style={{ background: "rgba(0,0,0,0.6)" }}>
              <Loader size={14} color="#B78FFF" className="animate-spin" />
              <span style={{ fontSize: 9, color: "#B78FFF", fontFamily: "var(--font-sans)" }}>{progress}%</span>
            </div>
          )}

          {status === "error" && hoveredIndex !== i && (
            <div className="absolute inset-0 flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.6)" }}>
              <span style={{ fontSize: 9, color: "#FF4C51", fontFamily: "var(--font-sans)" }}>Failed</span>
            </div>
          )}

          {status !== "uploading" && hoveredIndex === i && (
            <div className="absolute inset-0 flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.55)" }}>
              <button onClick={() => removeFile(i)}
                className="size-6 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: "rgba(220,50,50,0.9)" }}>
                <X size={12} color="#fff" />
              </button>
            </div>
          )}
        </div>
        );
      })}

      <input ref={fileInputRef} type="file" accept="image/*,video/*" multiple className="hidden"
        onChange={handleFileChange} />
      <button onClick={() => fileInputRef.current?.click()}
        className="size-15 rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-white/5"
        style={{ border: "1px dashed #FFFFFF0F", color: "#8A88A0" }}>
        <Plus size={18} />
      </button>

      <div className="relative"
        onMouseEnter={() => setGalleryHovered(true)}
        onMouseLeave={() => setGalleryHovered(false)}>
        <button onClick={() => router.push("/ai-media-gallery")}
          className="size-15 rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-white/5"
          style={{ border: "1px dashed #FFFFFF0F", color: "#8A88A0" }}>
          📂
        </button>
        <span className="pointer-events-none absolute top-full mt-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md p-1 text-[11px] font-medium z-50 transition-opacity duration-150"
          style={{ background: "#2E2C45", border: "1px solid rgba(255,255,255,0.08)", color: "#f0eef8", opacity: galleryHovered ? 1 : 0 }}>
          Open Gallery
        </span>
      </div>
    </div>
  );
}
