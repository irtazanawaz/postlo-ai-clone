"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import MediaCard, { type MediaItem } from "@/components/dashboard/MediaCard";

type FilterTab = "all" | "image" | "video";

const GRADIENTS = [
  "linear-gradient(135deg, rgba(123,47,255,0.3) 0%, rgba(0,212,200,0.2) 100%)",
  "linear-gradient(135deg, rgba(255,107,74,0.3) 0%, rgba(255,180,70,0.2) 100%)",
  "linear-gradient(135deg, rgba(34,212,107,0.25) 0%, rgba(59,139,255,0.2) 100%)",
  "linear-gradient(135deg, rgba(0,212,200,0.25) 0%, rgba(123,47,255,0.2) 100%)",
];

const MEDIA: MediaItem[] = [
  { id: "1",  title: "Futuristic desk golden hour",  date: "Today",  type: "image", gradient: GRADIENTS[0], icon: "/icons/🖥️.png", prompt: "futuristic desk setup golden hour lighting" },
  { id: "2",  title: "Morning routine aesthetic",    date: "Today",  type: "video", gradient: GRADIENTS[1], icon: "/icons/🎬.png", prompt: "morning routine aesthetic vlog" },
  { id: "3",  title: "Eco flat lay bamboo products", date: "Mar 16", type: "image", gradient: GRADIENTS[2], icon: "/icons/🌿.png", prompt: "eco flat lay bamboo sustainable products" },
  { id: "4",  title: "Minimal office neon blue",     date: "Mar 11", type: "image", gradient: GRADIENTS[3], icon: "/icons/🖥️.png", prompt: "minimal office setup neon blue lighting" },
  { id: "5",  title: "Golden hour lifestyle coffee", date: "Mar 11", type: "image", gradient: GRADIENTS[0], icon: "/icons/🌅.png", prompt: "golden hour lifestyle coffee aesthetic" },
  { id: "6",  title: "Finance tips Gen Z video",     date: "Mar 14", type: "video", gradient: GRADIENTS[1], icon: "/icons/🎬.png", prompt: "finance tips gen z short video" },
  { id: "7",  title: "Abstract light concept art",   date: "Mar 13", type: "image", gradient: GRADIENTS[2], icon: "/icons/✨.png", prompt: "abstract light concept art studio" },
  { id: "8",  title: "Spring flat lay flowers",      date: "Mar 12", type: "image", gradient: GRADIENTS[3], icon: "/icons/🌿.png", prompt: "spring flat lay flowers pastel" },
  { id: "9",  title: "Cozy living room minimal",     date: "Mar 11", type: "image", gradient: GRADIENTS[0], icon: "/icons/🖼️.png", prompt: "cozy living room minimal interior" },
  { id: "10", title: "Eco office timelapse",          date: "Mar 10", type: "video", gradient: GRADIENTS[1], icon: "/icons/🎬.png", prompt: "eco office timelapse sustainable workspace" },
  { id: "11", title: "Brand identity moodboard",     date: "Mar 10", type: "image", gradient: GRADIENTS[2], icon: "/icons/🎨.png", prompt: "brand identity moodboard design" },
  { id: "12", title: "AI product showcase reel",     date: "Mar 9",  type: "video", gradient: GRADIENTS[3], icon: "/icons/🤖.png", prompt: "AI product showcase reel animation" },
  { id: "13", title: "Finance dashboard screenshot", date: "Mar 9",  type: "image", gradient: GRADIENTS[0], icon: "/icons/📊.png", prompt: "finance dashboard data visualization" },
  { id: "14", title: "Luxury lifestyle portrait",    date: "Mar 8",  type: "image", gradient: GRADIENTS[1], icon: "/icons/👤.png", prompt: "luxury lifestyle portrait photography" },
  { id: "15", title: "Tech workspace tour video",    date: "Mar 7",  type: "video", gradient: GRADIENTS[2], icon: "/icons/🎬.png", prompt: "tech workspace tour video walkthrough" },
];

const TABS: { key: FilterTab; label: string }[] = [
  { key: "all",   label: "All"        },
  { key: "image", label: "🎨 Images"  },
  { key: "video", label: "🎬 Videos"  },
];

const AIMediaGallery = () => {
  const router = useRouter();

  const [filter, setFilter]     = useState<FilterTab>("all");
  const [search, setSearch]     = useState("");
  const [selected, setSelected] = useState<string | null>("1");

  const counts = useMemo(() => ({
    all:   MEDIA.length,
    image: MEDIA.filter(m => m.type === "image").length,
    video: MEDIA.filter(m => m.type === "video").length,
  }), []);

  const filtered = useMemo(() =>
    MEDIA.filter(m => {
      const matchesType   = filter === "all" || m.type === filter;
      const matchesSearch = !search
        || m.title.toLowerCase().includes(search.toLowerCase())
        || m.prompt?.toLowerCase().includes(search.toLowerCase());
      return matchesType && matchesSearch;
    }),
  [filter, search]);

  return (
    <div className="p-6" style={{ background: "#12121a", minHeight: "100%" }}>

      <div className="flex items-center justify-between sm:gap-3 gap-2 mb-4 text-sm sm:text-[16px]">
        <h1 className="whitespace-nowrap" style={{ fontFamily: "var(--font-sans)", fontWeight: 700, color: "#F0EEF8" }}>
          AI Media Gallery
        </h1>
        <div className="flex gap-2 shrink-0">
          {[
            { label: "+ Image", href: "/ai-image-studio"   },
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

      <div>
        {filtered.length === 0 ? (
          <div className="flex items-center justify-center h-48"
            style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#6B6880" }}>
            No media found
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {filtered.map(item => (
              <MediaCard
                key={item.id}
                item={item}
                selected={selected === item.id}
                onClick={() => setSelected(item.id)}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default withPageTitle("AI Media Gallery", AIMediaGallery);
