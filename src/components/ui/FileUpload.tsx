"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";

interface UploadedFile {
  file: File;
  preview: string | null;
}

interface FileUploadProps {
  accept?: string;
  maxSizeMB?: number;
  hint?: string;
  onChange?: (files: File[]) => void;
}

export default function FileUpload({
  accept = "image/*,video/*",
  maxSizeMB = 20,
  hint,
  onChange,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploaded, setUploaded] = useState<UploadedFile | null>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addFile = useCallback(
    (incoming: FileList | null) => {
      const file = incoming?.[0];
      if (!file) return;
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`"${file.name}" exceeds ${maxSizeMB}MB limit.`);
        return;
      }
      setError(null);
      const preview = file.type.startsWith("image/")
        ? URL.createObjectURL(file)
        : null;
      setUploaded({ file, preview });
    },
    [maxSizeMB],
  );

  useEffect(() => {
    onChange?.(uploaded ? [uploaded.file] : []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploaded]);

  const remove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (uploaded?.preview) URL.revokeObjectURL(uploaded.preview);
    setUploaded(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };
  const onDragLeave = () => setDragging(false);
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    addFile(e.dataTransfer.files);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => addFile(e.target.files)}
      />

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className="relative rounded-lg overflow-hidden cursor-pointer transition-all duration-300"
        style={{
          border: `1px dashed ${dragging ? "var(--color-primary)" : uploaded ? "color-mix(in srgb,var(--color-primary) 30%,transparent)" : "var(--color-border2)"}`,
          background: dragging ? "color-mix(in srgb,var(--color-primary) 6%,transparent)" : "transparent",
          minHeight: uploaded?.preview ? 125 : "auto",
        }}
        onMouseEnter={(e) => {
          if (!uploaded?.preview) {
            (e.currentTarget as HTMLDivElement).style.borderColor = "var(--color-primary)";
            (e.currentTarget as HTMLDivElement).style.background =
              "color-mix(in srgb,var(--color-primary) 4%,transparent)";
          }
        }}
        onMouseLeave={(e) => {
          if (!uploaded?.preview) {
            (e.currentTarget as HTMLDivElement).style.borderColor =
              "var(--color-border2)";
            (e.currentTarget as HTMLDivElement).style.background =
              "transparent";
          }
        }}
      >
        {uploaded?.preview ? (
          <>
            <Image
              src={uploaded.preview}
              alt={uploaded.file.name}
              fill
              className="object-cover"
            />
            <button
              onClick={remove}
              className="absolute top-2 right-2 z-10 size-7 rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-black/60"
              style={{
                background: "rgba(0,0,0,0.45)",
                backdropFilter: "blur(4px)",
              }}
            >
              <X size={13} color="#fff" />
            </button>
          </>
        ) : (
          <div style={{ padding: 20, textAlign: "center" }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>📎</div>
            <div
              style={{
                fontSize: 13,
                color: "var(--color-muted2)",
                fontFamily: "var(--font-sans)",
              }}
            >
              Drop files here or{" "}
              <span style={{ color: "var(--color-primary-soft)", fontWeight: 500 }}>
                click to attach
              </span>
            </div>
            <div
              style={{
                fontSize: 11,
                color: "var(--color-muted)",
                marginTop: 4,
                fontFamily: "var(--font-sans)",
              }}
            >
              {hint ??
                `Screenshots, screen recordings welcome · Max ${maxSizeMB}MB`}
            </div>
          </div>
        )}
      </div>

      {error && (
        <p
          className="mt-2 text-[12px]"
          style={{ color: "#FF6B4A", fontFamily: "var(--font-sans)" }}
        >
          {error}
        </p>
      )}
    </div>
  );
}
