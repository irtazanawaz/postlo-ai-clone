"use client";

import { useState } from "react";
import { MonitorDown } from "lucide-react";
import toast from "react-hot-toast";

export interface VideoExportButtonProps {
  videoUrl?: string;
  filename?: string;
}

export default function VideoExportButton({
  videoUrl,
  filename = "postlo-4k-export.mp4",
}: VideoExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!videoUrl) {
      toast.error("No video to export yet");
      return;
    }

    setIsExporting(true);
    try {
      const response = await fetch(videoUrl);
      const buffer = await response.arrayBuffer();
      const blob = new Blob([buffer], { type: "video/mp4" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("Export started!");
    } catch {
      toast.error("Export failed. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={!videoUrl || isExporting}
      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:bg-(--hover-subtle)"
      style={{
        fontFamily: "var(--font-sans)",
        background: "var(--color-border)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "var(--color-muted2)",
      }}
    >
      <MonitorDown size={13} />
      {isExporting ? "Exporting…" : "4K Export"}
    </button>
  );
}
