"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";

interface UploadedFile {
  file: File;
  previewUrl: string;
}

export interface MediaUploaderProps {
  onFilesChange?: (files: File[]) => void;
}

const AI_MEDIA_ITEMS = [
  { type: "image" as const, route: "/ai-image-studio", src: "/icons/🖼️.png", alt: "Image" },
  { type: "video" as const, route: "/ai-video-generator", src: "/icons/🎬.png", alt: "Video" },
];

export default function MediaUploader({ onFilesChange }: MediaUploaderProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [galleryHovered, setGalleryHovered] = useState(false);

  useEffect(() => {
    return () => { uploadedFiles.forEach(f => URL.revokeObjectURL(f.previewUrl)); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setUploadedFiles(prev => {
      const next = [...prev, ...files.map(file => ({ file, previewUrl: URL.createObjectURL(file) }))];
      onFilesChange?.(next.map(f => f.file));
      return next;
    });
    e.target.value = "";
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => {
      URL.revokeObjectURL(prev[index].previewUrl);
      const next = prev.filter((_, i) => i !== index);
      onFilesChange?.(next.map(f => f.file));
      return next;
    });
  };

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

      {uploadedFiles.map(({ file, previewUrl }, i) => (
        <div key={`upload-${i}`} className="relative shrink-0 rounded-[10px] overflow-hidden cursor-pointer"
          style={{ width: 60, height: 60, border: "1px solid rgba(255,255,255,0.1)" }}
          onMouseEnter={() => setHoveredIndex(i)}
          onMouseLeave={() => setHoveredIndex(null)}>
          {file.type.startsWith("video/") ? (
            <video src={previewUrl} className="w-full h-full object-cover" muted />
          ) : (
            <img src={previewUrl} alt={file.name} className="w-full h-full object-cover" />
          )}
          {hoveredIndex === i && (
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
      ))}

      <input ref={fileInputRef} type="file" accept="image/*,video/*" multiple className="hidden" onChange={handleFileChange} />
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
