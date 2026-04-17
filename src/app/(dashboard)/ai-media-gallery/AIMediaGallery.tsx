"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import MediaCard from "@/components/dashboard/MediaCard";
import { useApiQuery } from "@/lib/api/useApi";
import { galleryUrl, type GalleryResponse } from "@/lib/api";

type FilterKey = "all" | "images" | "videos";

const TABS: { key: FilterKey; label: string }[] = [
  { key: "all",    label: "All" },
  { key: "images", label: "🎨 Images" },
  { key: "videos", label: "🎬 Videos" },
];

const AIMediaGallery = () => {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [search, setSearch] = useState("");

  const { data, isLoading } = useApiQuery<GalleryResponse>(galleryUrl(page));
  const items = data?.results ?? [];
  const total = data?.pages ?? 1;

  const totalCount = items.length;
  const imageCount = items.filter(i => !i.name?.match(/\.(mp4|mov|webm|mkv)$/i)).length;
  const videoCount = items.filter(i =>  i.name?.match(/\.(mp4|mov|webm|mkv)$/i)).length;
  const counts: Record<FilterKey, number> = { all: totalCount, images: imageCount, videos: videoCount };

  return (
    <div className="p-6 min-h-[calc(100vh-160px)]" style={{ background: "#12121a" }}>

      <div className="flex items-center justify-between sm:gap-3 gap-2 mb-4 text-sm sm:text-[16px]">
        <h1 className="whitespace-nowrap" style={{ fontFamily: "var(--font-sans)", fontWeight: 700, color: "#F0EEF8" }}>
          AI Media Gallery
        </h1>
        <div className="flex gap-2 shrink-0">
          {[
            { label: "+ Image", href: "/ai-image-studio" },
            { label: "+ Video", href: "/ai-video-generator" },
          ].map(({ label, href }) => (
            <button key={label} onClick={() => router.push(href)}
              className="px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer transition-all"
              style={{ fontFamily: "var(--font-sans)", background: "#1E1E2E", border: "1px solid rgba(255,255,255,0.12)", color: "#F0EEF8" }}
              onMouseEnter={e => { const b = e.currentTarget; b.style.background = "rgba(123,47,255,0.35)"; b.style.borderColor = "rgba(123,47,255,0.6)"; b.style.color = "#B78FFF"; }}
              onMouseLeave={e => { const b = e.currentTarget; b.style.background = "#1E1E2E"; b.style.borderColor = "rgba(255,255,255,0.12)"; b.style.color = "#F0EEF8"; }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex w-full sm:w-auto items-center gap-1 rounded-[11px] p-1" style={{ background: "#1E1E2E", border: "1px solid #FFFFFF0F" }}>
          {TABS.map(tab => {
            const isActive = filter === tab.key;
            return (
              <button key={tab.key} onClick={() => setFilter(tab.key)}
                className={[
                  "flex flex-1 sm:flex-none items-center justify-center gap-1.5 px-2 sm:px-3.5 py-2 rounded-md text-[12px] font-semibold cursor-pointer transition-all whitespace-nowrap",
                  isActive
                    ? "bg-[#7B2FFF] text-white"
                    : "bg-transparent text-[#8A88A0] hover:bg-[rgba(123,47,255,0.1)] hover:text-[#B78FFF]",
                ].join(" ")}
                style={{ fontFamily: "var(--font-sans)" }}>
                {tab.label} ({counts[tab.key]})
              </button>
            );
          })}
        </div>

        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by prompt..."
          className="rounded-[11px] p-3 text-[12px] outline-none flex-1 min-w-40 max-w-full sm:max-w-75 placeholder:text-[#5A5870] transition-all border border-[#FFFFFF0F] focus:border-[#7B2FFF] text-[#F0EEF8] bg-[#1E1E2E]"
          style={{ fontFamily: "var(--font-sans)" }}
        />
      </div>

      <div className="flex flex-col justify-between min-h-[calc(100vh-160px)]">
        {isLoading ? (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="rounded-xl animate-pulse" style={{ aspectRatio: "1/1", background: "#1E1E2E" }} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="flex items-center justify-center h-48"
            style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#6B6880" }}>
            No media found. Generate your first image!
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {items.map(item => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {total > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ fontFamily: "var(--font-sans)", background: "#1E1E2E", border: "1px solid rgba(255,255,255,0.1)", color: "#F0EEF8" }}>
              ← Prev
            </button>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#8A88A0" }}>
              {page} / {total}
            </span>
            <button
              onClick={() => setPage(p => Math.min(total, p + 1))}
              disabled={page === total}
              className="px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ fontFamily: "var(--font-sans)", background: "#1E1E2E", border: "1px solid rgba(255,255,255,0.1)", color: "#F0EEF8" }}>
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default withPageTitle("AI Media Gallery", AIMediaGallery);
