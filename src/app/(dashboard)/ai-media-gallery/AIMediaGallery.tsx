"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Images, SearchX } from "lucide-react";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import MediaCard from "@/components/dashboard/MediaCard";
import Empty from "@/components/ui/Empty";
import { useApiQuery } from "@/lib/api/useApi";
import { galleryUrl, type GalleryResponse } from "@/lib/api";

type FilterKey = "all" | "image" | "video";

const TABS: { key: FilterKey; label: string }[] = [
  { key: "all",   label: "All" },
  { key: "image", label: "🎨 Images" },
  { key: "video", label: "🎬 Videos" },
];

const PAGE_LIMIT = 20;

const AIMediaGallery = () => {
  const router = useRouter();
  const [page, setPage]     = useState(1);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => { setPage(1); }, [filter, debouncedSearch]);

  const { data, isLoading } = useApiQuery<GalleryResponse>(
    galleryUrl(page, { limit: PAGE_LIMIT, type: filter, q: debouncedSearch })
  );

  const items = data?.results ?? [];
  const totalPages = data?.pages ?? 1;
  const TAB_EMPTY: Record<FilterKey, { title: string; description: string; href: string; label: string }> = {
    all:   { title: "Your gallery is empty",  description: "Generate your first image or video and it will appear here.", href: "/ai-image-studio",    label: "Generate Image" },
    image: { title: "No images yet",          description: "Head to the Image Studio and generate your first image.",     href: "/ai-image-studio",    label: "Generate Image" },
    video: { title: "No videos yet",          description: "Head to the Video Generator and create your first video.",    href: "/ai-video-generator", label: "Generate Video" },
  };

  const emptyProps = debouncedSearch
    ? {
        icon: SearchX,
        title: "No results found",
        description: "Try adjusting your search or filter to find what you're looking for.",
      }
    : {
        icon: Images,
        ...TAB_EMPTY[filter],
        action: (
          <button
            onClick={() => router.push(TAB_EMPTY[filter].href)}
            className="mt-1 px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer transition-all hover:opacity-85 active:scale-95"
            style={{ background: "#7B2FFF", color: "#fff", fontFamily: "var(--font-sans)", boxShadow: "0 2px 16px rgba(123,47,255,0.4)" }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 4px 24px rgba(123,47,255,0.6)")}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 2px 16px rgba(123,47,255,0.4)")}>
            {TAB_EMPTY[filter].label}
          </button>
        ),
      };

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
                {tab.label}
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
            {Array.from({ length: PAGE_LIMIT }).map((_, i) => (
              <div key={i} className="rounded-xl animate-pulse" style={{ aspectRatio: "1/1", background: "#1E1E2E" }} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <Empty {...emptyProps} py="py-24" />
        ) : (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {items.map(item => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ fontFamily: "var(--font-sans)", background: "#1E1E2E", border: "1px solid rgba(255,255,255,0.1)", color: "#F0EEF8" }}>
              ← Prev
            </button>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#8A88A0" }}>
              {page} / {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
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

export default withPageTitle("AI Media Gallery", AIMediaGallery, "All your AI-generated media");
