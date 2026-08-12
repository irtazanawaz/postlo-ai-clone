"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Plus, X, Loader, FileText, Clapperboard } from "lucide-react";
import toast from "react-hot-toast";
import { uploadMedia, uploadDocument, uploadThumbnailSimple, linkThumbnailToVideo } from "@/services/media";
import { ApiError } from "@/lib/api";
import type { MediaItem } from "@/types/media";
import MediaPickerDialog from "@/components/dashboard/MediaPickerDialog";
import MediaPreviewDialog from "@/components/ui/MediaPreviewDialog";
import { BiPalette } from "react-icons/bi";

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
  allowDocuments?: boolean;
}

const MAX_MEDIA = 8;
const MAX_VISIBLE = 5;
const VIDEO_URL_RE = /\.(mp4|mov|webm)(\?|$)/i;
const DOC_EXT_RE = /\.(pdf|docx?|pptx?)$/i;
const ALLOWED_EXT_RE = /\.(jpe?g|png|gif|webp|bmp|mp4|mov|webm)$/i;
const ALLOWED_EXT_WITH_DOCS_RE =
  /\.(jpe?g|png|gif|webp|bmp|mp4|mov|webm|pdf|docx?|pptx?)$/i;
const ALLOWED_FORMATS = "JPG, JPEG, PNG, GIF, WebP, MP4, MOV, WebM";
const ALLOWED_FORMATS_WITH_DOCS =
  "JPG, PNG, GIF, WebP, MP4, MOV, WebM, PDF, DOC, DOCX, PPT, PPTX";

const AI_ACTIONS = [
  {
    type: "image" as const,
    route: "/ai-image-studio",
    Icon: BiPalette,
  },
  {
    type: "video" as const,
    route: "/ai-video-generator",
    Icon: Clapperboard,
  },
];

function isVideoEntry(file: File | undefined, previewUrl: string) {
  return file?.type?.startsWith("video/") || VIDEO_URL_RE.test(previewUrl);
}

function captureVideoThumbnail(blobUrl: string): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.src = blobUrl;
    video.muted = true;
    video.preload = "metadata";
    video.crossOrigin = "anonymous";

    video.addEventListener("loadedmetadata", () => {
      video.currentTime = Math.min(1, video.duration / 2);
    });

    video.addEventListener(
      "seeked",
      () => {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext("2d")?.drawImage(video, 0, 0);
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error("Blank frame"))),
          "image/jpeg",
          0.85,
        );
      },
      { once: true },
    );

    video.addEventListener("error", reject);
  });
}

function toInitialEntries(media: MediaItem[]): FileEntry[] {
  return media.map((item) => ({
    previewUrl: item.path,
    status: "done" as const,
    mediaItem: item,
    progress: 100,
  }));
}

export default function MediaUploader({
  onMediaChange,
  onUploadStateChange,
  initialMedia,
  allowDocuments = false,
}: MediaUploaderProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);
  const filesRef = useRef<FileEntry[]>([]);

  const [files, setFiles] = useState<FileEntry[]>(() =>
    toInitialEntries(initialMedia ?? []),
  );
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [galleryHovered, setGalleryHovered] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const onMediaChangeRef = useRef(onMediaChange);
  const onUploadStateChangeRef = useRef(onUploadStateChange);
  onMediaChangeRef.current = onMediaChange;
  onUploadStateChangeRef.current = onUploadStateChange;

  useEffect(() => {
    filesRef.current = files;
    onMediaChangeRef.current?.(
      files
        .filter((f) => f.status === "done" && f.mediaItem)
        .map((f) => f.mediaItem as MediaItem),
    );
    onUploadStateChangeRef.current?.(
      files.some((f) => f.status === "uploading"),
    );
  }, [files]);

  useEffect(() => {
    return () => {
      filesRef.current.forEach((f) => {
        if (f.previewUrl.startsWith("blob:")) URL.revokeObjectURL(f.previewUrl);
      });
    };
  }, []);

  const updateEntry = useCallback(
    (previewUrl: string, patch: Partial<FileEntry>) => {
      setFiles((prev) =>
        prev.map((f) =>
          f.previewUrl === previewUrl ? ({ ...f, ...patch } as FileEntry) : f,
        ),
      );
    },
    [],
  );

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => {
      const entry = prev[index];
      if (entry.previewUrl.startsWith("blob:"))
        URL.revokeObjectURL(entry.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  const moveFile = useCallback((from: number, to: number) => {
    setFiles((prev) => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  }, []);

  const handleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = Array.from(e.target.files ?? []);
      if (!selected.length) return;
      e.target.value = "";
      const currentCount = filesRef.current.length;
      if (currentCount >= MAX_MEDIA) {
        toast.error(`You can upload a maximum of ${MAX_MEDIA} media files.`);
        return;
      }

      const hasDoc = selected.some((f) => DOC_EXT_RE.test(f.name));
      if (hasDoc && !allowDocuments) {
        toast("Documents are only supported on LinkedIn.", { icon: "ℹ️" });
        return;
      }

      const extRe = allowDocuments ? ALLOWED_EXT_WITH_DOCS_RE : ALLOWED_EXT_RE;
      const formats = allowDocuments
        ? ALLOWED_FORMATS_WITH_DOCS
        : ALLOWED_FORMATS;
      const invalid = selected.filter((f) => !extRe.test(f.name));
      if (invalid.length > 0) {
        toast.error(
          `Unsupported file type: "${invalid[0].name}". Allowed formats: ${formats}.`,
        );
        return;
      }

      const remaining = MAX_MEDIA - currentCount;
      const accepted = selected.slice(0, remaining);
      if (accepted.length < selected.length) {
        toast.error(
          `Only ${remaining} more file${remaining === 1 ? "" : "s"} can be added (max ${MAX_MEDIA}).`,
        );
      }

      const newEntries: FileEntry[] = accepted.map((file) => ({
        file,
        previewUrl: URL.createObjectURL(file),
        status: "uploading" as const,
        progress: 0,
      }));
      setFiles((prev) => [...prev, ...newEntries]);

      for (const entry of newEntries) {
        if (!entry.file) continue;
        try {
          let mediaItem = await uploadMedia(entry.file, (progress) =>
            updateEntry(entry.previewUrl, { progress }),
          );

          if (entry.file.type.startsWith("video/") && mediaItem.id) {
            try {
              const thumbnailBlob = await captureVideoThumbnail(entry.previewUrl);
              const thumbnailFile = new File([thumbnailBlob], "thumbnail.jpg", {
                type: "image/jpeg",
              });
              const { path: thumbnailPath } = await uploadThumbnailSimple(thumbnailFile);
              await linkThumbnailToVideo(mediaItem.id, thumbnailPath);
              mediaItem = { ...mediaItem, thumbnail: thumbnailPath };
            } catch {
              // thumbnail failure is non-fatal — video still uploads
            }
          }

          updateEntry(entry.previewUrl, {
            status: "done",
            mediaItem,
            progress: 100,
          });
        } catch (err) {
          updateEntry(entry.previewUrl, { status: "error", progress: 0 });
          const formats = allowDocuments
            ? ALLOWED_FORMATS_WITH_DOCS
            : ALLOWED_FORMATS;
          const isExtensionError =
            err instanceof ApiError &&
            /extension|file.*(type|format)/i.test(err.message);
          toast.error(
            isExtensionError
              ? `"${entry.file.name}" has an unsupported format. Allowed: ${formats}.`
              : `Failed to upload "${entry.file.name}". Please remove it and try again.`,
          );
        }
      }
    },
    [updateEntry, allowDocuments],
  );

  const handleDocFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = Array.from(e.target.files ?? []);
      if (!selected.length) return;
      e.target.value = "";
      const currentCount = filesRef.current.length;
      if (currentCount >= MAX_MEDIA) {
        toast.error(`You can upload a maximum of ${MAX_MEDIA} media files.`);
        return;
      }
      if (!allowDocuments) {
        toast("Documents are only supported on LinkedIn.", { icon: "ℹ️" });
      }
      const invalid = selected.filter((f) => !DOC_EXT_RE.test(f.name));
      if (invalid.length > 0) {
        toast.error(
          `Unsupported file type: "${invalid[0].name}". Allowed formats: ${ALLOWED_FORMATS_WITH_DOCS}.`,
        );
        return;
      }
      const remaining = MAX_MEDIA - currentCount;
      const accepted = selected.slice(0, remaining);
      if (accepted.length < selected.length) {
        toast.error(
          `Only ${remaining} more file${remaining === 1 ? "" : "s"} can be added (max ${MAX_MEDIA}).`,
        );
      }
      const newEntries: FileEntry[] = accepted.map((file) => ({
        file,
        previewUrl: URL.createObjectURL(file),
        status: "uploading" as const,
        progress: 0,
      }));
      setFiles((prev) => [...prev, ...newEntries]);
      for (const entry of newEntries) {
        if (!entry.file) continue;
        try {
          const mediaItem = await uploadDocument(entry.file);
          updateEntry(entry.previewUrl, {
            status: "done",
            mediaItem,
            progress: 100,
          });
        } catch (err) {
          updateEntry(entry.previewUrl, { status: "error", progress: 0 });
          const isExtensionError =
            err instanceof ApiError &&
            /extension|file.*(type|format)/i.test(err.message);
          toast.error(
            isExtensionError
              ? `"${entry.file.name}" has an unsupported format. Allowed: PDF, DOC, DOCX.`
              : `Failed to upload "${entry.file.name}". Please remove it and try again.`,
          );
        }
      }
    },
    [updateEntry, allowDocuments],
  );

  const hasDocInFiles = files.some((f) =>
    DOC_EXT_RE.test(f.file?.name ?? f.previewUrl),
  );
  const hasMediaInFiles = files.some(
    (f) => !DOC_EXT_RE.test(f.file?.name ?? f.previewUrl),
  );

  const doneFiles = files.filter((f) => f.status === "done");
  const showFiles =
    files.length > MAX_VISIBLE ? files.slice(0, MAX_VISIBLE - 1) : files;
  const overflowFile =
    files.length > MAX_VISIBLE ? files[MAX_VISIBLE - 1] : null;
  const overflowCount =
    files.length > MAX_VISIBLE ? files.length - (MAX_VISIBLE - 1) : 0;

  const openLightbox = (previewUrl: string) => {
    const idx = doneFiles.findIndex((f) => f.previewUrl === previewUrl);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const handleLightboxReorder = useCallback(
    (from: number, to: number) => {
      const fromIdx = files.findIndex((f) => f.previewUrl === doneFiles[from]?.previewUrl);
      const toIdx = files.findIndex((f) => f.previewUrl === doneFiles[to]?.previewUrl);
      if (fromIdx !== -1 && toIdx !== -1) moveFile(fromIdx, toIdx);
      setLightboxIndex(to);
    },
    [files, doneFiles, moveFile],
  );

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {AI_ACTIONS.map(({ type, route, Icon }) => (
        <div
          key={type}
          onClick={() => router.push(route)}
          className="relative size-15 rounded-[10px] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-80"
          style={{
            background:
              type === "image"
                ? "var(--color-media-image-bg)"
                : "var(--color-media-video-bg)",
            border: "1px solid var(--color-border)",
          }}
        >
          <Icon size={22} color="var(--color-icon-default)" />
          <span
            className="absolute bottom-0.5 right-0.5 text-[8px] font-bold"
            style={{
              background: "var(--color-media-ai-badge)",
              borderRadius: 3,
              padding: "1px 4px",
              color: "var(--color-on-primary)",
            }}
          >
            AI
          </span>
        </div>
      ))}

      <button
        onClick={() =>
          !(hasMediaInFiles || hasDocInFiles) && docInputRef.current?.click()
        }
        className="relative size-15 rounded-[10px] flex flex-col items-center justify-center shrink-0 cursor-pointer hover:opacity-80 transition-opacity gap-1"
        style={{
          background: "color-mix(in srgb,var(--color-primary) 10%,transparent)",
          border: "1.5px solid color-mix(in srgb,var(--color-primary) 50%,transparent)",
          opacity: hasMediaInFiles || hasDocInFiles ? 0.3 : 1,
          pointerEvents: hasMediaInFiles || hasDocInFiles ? "none" : "auto",
        }}
      >
        <FileText size={18} color="var(--color-icon-default)" />
        <span
          className="text-[8px] font-semibold"
          style={{ color: "var(--color-icon-default)", fontFamily: "var(--font-sans)" }}
        >
          Document
        </span>
      </button>
      <div
        className="relative"
        onMouseEnter={() => setGalleryHovered(true)}
        onMouseLeave={() => setGalleryHovered(false)}
      >
        <button
          onClick={() => setPickerOpen(true)}
          className="size-15 rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-(--hover-subtle)"
          style={{ border: "1px dashed var(--color-border)", color: "var(--color-muted3)" }}
        >
          📂
        </button>
        <span
          className="pointer-events-none absolute top-full mt-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md p-1 text-[11px] font-medium z-50 transition-opacity duration-150"
          style={{
            background: "var(--color-input-bg)",
            border: "1px solid var(--color-input-border)",
            color: "var(--color-off-white)",
            opacity: galleryHovered ? 1 : 0,
          }}
        >
          Open Gallery
        </span>
      </div>
      {showFiles.map(({ file, previewUrl, status, progress }, i) => (
        <div
          key={previewUrl}
          className="relative shrink-0 cursor-pointer"
          style={{
            width: 60,
            height: 60,
            borderRadius: 10,
            opacity: dragIndex === i ? 0.45 : 1,
            boxShadow: dragOverIndex === i && dragIndex !== i ? "0 0 0 2px var(--color-primary)" : undefined,
            transition: "box-shadow 0.1s, opacity 0.1s",
          }}
          onMouseEnter={() => setHoveredIndex(i)}
          onMouseLeave={() => setHoveredIndex(null)}
          onClick={() => status === "done" && openLightbox(previewUrl)}
          draggable={status === "done"}
          onDragStart={(e) => { e.dataTransfer.effectAllowed = "move"; setDragIndex(i); }}
          onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; setDragOverIndex(i); }}
          onDrop={(e) => { e.preventDefault(); if (dragIndex !== null && dragIndex !== i) moveFile(dragIndex, i); setDragIndex(null); setDragOverIndex(null); }}
          onDragEnd={() => { setDragIndex(null); setDragOverIndex(null); }}
        >
          {/* Image/video clipped independently so the X button is not clipped */}
          <div
            className="w-full h-full rounded-[10px] overflow-hidden"
            style={{
              border: `1px solid ${status === "error" ? "rgba(220,50,50,0.5)" : "var(--color-border)"}`,
            }}
          >
            {(
              file ? DOC_EXT_RE.test(file.name) : DOC_EXT_RE.test(previewUrl)
            ) ? (
              <div
                className="w-full h-full flex flex-col items-center justify-center gap-1 px-1"
                style={{ background: "var(--color-surface-800)" }}
              >
                <span className="text-[18px]">
                  {(file?.name ?? previewUrl).toLowerCase().includes(".pdf")
                    ? "📄"
                    : "📝"}
                </span>
                <span
                  className="text-[8px] text-center leading-tight truncate w-full"
                  style={{ color: "var(--color-muted3)", fontFamily: "var(--font-sans)" }}
                >
                  {file?.name ?? "Document"}
                </span>
              </div>
            ) : isVideoEntry(file, previewUrl) ? (
              <video
                src={previewUrl}
                className="w-full h-full object-cover"
                muted
                preload="metadata"
              />
            ) : (
              <img
                src={previewUrl}
                alt={file?.name ?? ""}
                className="w-full h-full object-cover"
              />
            )}

            {status === "uploading" && (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-1"
                style={{ background: "rgba(0,0,0,0.6)" }}
              >
                <Loader size={14} color="var(--color-primary-soft)" className="animate-spin" />
                <span
                  style={{
                    fontSize: 9,
                    color: "var(--color-primary-soft)",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {progress}%
                </span>
              </div>
            )}

            {status === "error" && hoveredIndex !== i && (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: "rgba(0,0,0,0.6)" }}
              >
                <span
                  style={{
                    fontSize: 9,
                    color: "#FF4C51",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  Failed
                </span>
              </div>
            )}
          </div>

          {status !== "uploading" && hoveredIndex === i && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeFile(i);
              }}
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
          className="relative shrink-0 rounded-[10px] overflow-hidden cursor-pointer"
          style={{
            width: 60,
            height: 60,
            border: "1px solid var(--color-border)",
          }}
          onClick={() => overflowFile && openLightbox(overflowFile.previewUrl)}
        >
          {(
            overflowFile.file
              ? DOC_EXT_RE.test(overflowFile.file.name)
              : DOC_EXT_RE.test(overflowFile.previewUrl)
          ) ? (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ background: "var(--color-surface-800)" }}
            >
              <span className="text-[20px]">
                {overflowFile.previewUrl.toLowerCase().includes(".pdf")
                  ? "📄"
                  : "📝"}
              </span>
            </div>
          ) : isVideoEntry(overflowFile.file, overflowFile.previewUrl) ? (
            <video
              src={overflowFile.previewUrl}
              className="w-full h-full object-cover"
              muted
            />
          ) : (
            <img
              src={overflowFile.previewUrl}
              className="w-full h-full object-cover"
            />
          )}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.4)" }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 400,
                color: "#fff",
                fontFamily: "var(--font-sans)",
              }}
            >
              +{overflowCount}
            </span>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        className="hidden"
        onChange={handleFileChange}
      />
      <input
        ref={docInputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        className="hidden"
        onChange={handleDocFileChange}
      />

      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={hasDocInFiles}
        className="size-15 rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-(--hover-subtle) transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
        style={{ border: "1px dashed var(--color-border)", color: "var(--color-muted3)" }}
      >
        <Plus size={18} />
      </button>

      <MediaPickerDialog
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        maxSelect={MAX_MEDIA - files.length}
        onSelect={(items) => {
          const currentCount = filesRef.current.length;
          const remaining = MAX_MEDIA - currentCount;
          if (remaining <= 0) {
            toast.error(`You can upload a maximum of ${MAX_MEDIA} media files.`);
            return;
          }
          const accepted = items.slice(0, remaining);
          if (accepted.length < items.length) {
            toast.error(
              `Only ${remaining} more file${remaining === 1 ? "" : "s"} can be added (max ${MAX_MEDIA}).`,
            );
          }
          const newEntries: FileEntry[] = accepted.map((item) => ({
            previewUrl: item.path,
            status: "done" as const,
            mediaItem: item,
            progress: 100,
          }));
          setFiles((prev) => [...prev, ...newEntries]);
        }}
      />

      {lightboxIndex !== null && (
        <MediaPreviewDialog
          items={doneFiles.map((f) => ({
            previewUrl: f.previewUrl,
            name: f.file?.name,
          }))}
          index={Math.min(lightboxIndex, doneFiles.length - 1)}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
          onReorder={handleLightboxReorder}
        />
      )}
    </div>

  );
}
