"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Images } from "lucide-react";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import MediaCard from "@/components/dashboard/MediaCard";
import Empty from "@/components/ui/Empty";
import { useApiQuery } from "@/lib/api/useApi";
import { galleryUrl, type GalleryResponse } from "@/lib/api";
import { DOC_RE } from "@/components/dashboard/DocPreview";
import Pagination from "@/components/ui/Pagination";

type FilterKey = "all" | "image" | "video" | "document";

const TABS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "image", label: "🎨 Images" },
  { key: "video", label: "🎬 Videos" },
  { key: "document", label: "📄 Files" },
];

const PAGE_LIMIT = 10;

const AIMediaGallery = () => {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<FilterKey>("all");

  useEffect(() => { setPage(1); }, [filter]);

  const { data, isLoading } = useApiQuery<GalleryResponse>(
    galleryUrl(page, { limit: PAGE_LIMIT, type: filter }),
    undefined,
    { keepPreviousData: true }
  );

  const results = data?.results ?? [];
  const items = filter === "all"
    ? results.filter(i => i.type !== "document" && !DOC_RE.test(i.path ?? "") && !DOC_RE.test(i.name ?? ""))
    : results;
  const totalPages = data?.pages ?? 1;

  const TAB_EMPTY: Record<FilterKey, { title: string; description: string; href: string; label: string }> = {
    all: { title: "Your gallery is empty", description: "Generate your first image or video and it will appear here.", href: "/ai-image-studio", label: "Generate Image" },
    image: { title: "No images yet", description: "Head to the Image Studio and generate your first image.", href: "/ai-image-studio", label: "Generate Image" },
    video: { title: "No videos yet", description: "Head to the Video Generator and create your first video.", href: "/ai-video-generator", label: "Generate Video" },
    document: { title: "No files yet", description: "Upload documents when creating a post and they will appear here.", href: "/create-post", label: "Create Post" },
  };

  const emptyProps = {
    icon: Images,
    ...TAB_EMPTY[filter],
    action: (
      <button
        onClick={() => router.push(TAB_EMPTY[filter].href)}
        className="mt-1 px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer transition-all hover:opacity-85 active:scale-95"
        style={{ background: "var(--color-primary)", color: "var(--color-on-primary)", fontFamily: "var(--font-sans)", boxShadow: "0 2px 16px color-mix(in srgb,var(--color-primary) 40%,transparent)" }}
        onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 4px 24px color-mix(in srgb,var(--color-primary) 60%,transparent)")}
        onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 2px 16px color-mix(in srgb,var(--color-primary) 40%,transparent)")}>
        {TAB_EMPTY[filter].label}
      </button>
    ),
  };

  return (
    <div className="p-6 min-h-[calc(100vh-160px)]" style={{ background: "var(--color-dark2)" }}>

      <div className="flex items-center justify-between sm:gap-3 gap-2 mb-4 text-sm sm:text-[16px]">
        <h1 className="whitespace-nowrap" style={{ fontFamily: "var(--font-sans)", fontWeight: 700, color: "var(--color-off-white)" }}>
          Media Gallery
        </h1>
        <div className="flex gap-2 shrink-0">
          {[
            { label: "+ Image", href: "/ai-image-studio" },
            { label: "+ Video", href: "/ai-video-generator" },
          ].map(({ label, href }) => (
            <button key={label} onClick={() => router.push(href)}
              className="px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer transition-all"
              style={{ fontFamily: "var(--font-sans)", background: "var(--color-surface-800)", border: "1px solid var(--color-border2)", color: "var(--color-off-white)" }}
              onMouseEnter={e => { const b = e.currentTarget; b.style.background = "color-mix(in srgb,var(--color-primary) 12%,transparent)"; b.style.borderColor = "color-mix(in srgb,var(--color-primary) 40%,transparent)"; b.style.color = "var(--color-primary-soft)"; }}
              onMouseLeave={e => { const b = e.currentTarget; b.style.background = "var(--color-surface-800)"; b.style.borderColor = "var(--color-border2)"; b.style.color = "var(--color-off-white)"; }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex w-full sm:w-auto items-center gap-1 rounded-[11px] p-1" style={{ background: "var(--color-surface-800)", border: "1px solid var(--color-border)" }}>
          {TABS.map(tab => {
            const isActive = filter === tab.key;
            return (
              <button key={tab.key} onClick={() => setFilter(tab.key)}
                className={[
                  "flex flex-1 sm:flex-none items-center justify-center gap-1.5 px-2 sm:px-3.5 py-2 rounded-md text-[12px] font-semibold cursor-pointer transition-all whitespace-nowrap",
                  isActive
                    ? "bg-primary text-on-primary"
                    : "bg-transparent text-[var(--color-muted3)] hover:bg-primary/10 hover:text-primary-soft",
                ].join(" ")}
                style={{ fontFamily: "var(--font-sans)" }}>
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between min-h-[calc(100vh-160px)]">
        {isLoading ? (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: PAGE_LIMIT }).map((_, i) => (
              <div key={i} className="rounded-xl animate-pulse" style={{ aspectRatio: "1/1", background: "var(--color-surface-800)" }} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <Empty {...emptyProps} py="py-24" />
        ) : (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {items.map(item => (
              <MediaCard
                key={item.id}
                item={item}
                onClick={undefined}
              />
            ))}
          </div>
        )}

        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
};

export default withPageTitle("Media Gallery", AIMediaGallery, "All your AI-generated media");
