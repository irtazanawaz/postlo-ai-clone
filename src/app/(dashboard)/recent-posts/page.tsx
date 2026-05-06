"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { useBackButton } from "@/lib/hooks/useBackButton";
import { useApiQuery } from "@/lib/api/useApi";
import { PLATFORM_ICON } from "@/lib/constants";
import Empty from "@/components/ui/Empty";
import type { RecentPostsResponse, RecentPostTag, PlatformKey } from "@/types/overview";

type Filter = "all" | "schedule" | "active";

const LIMIT = 12;

const FILTERS: { label: string; value: Filter }[] = [
  { label: "All",       value: "all"      },
  { label: "Scheduled", value: "schedule" },
  { label: "Active",    value: "active"   },
];

const AI_TAG_ICONS: Record<string, string> = {
  "AI Written": "/icons/✍️.png",
  "AI Image":   "/icons/🖼️.png",
  "AI Video":   "/icons/🎬.png",
};

const AI_KIND_TAGS: Record<string, RecentPostTag> = {
  ai_writing: { label: "AI Written", color: "#00D4C8", bg: "#00D4C81A", border: "1px solid #00D4C833" },
  ai_image:   { label: "AI Image",   color: "#00D4C8", bg: "#00D4C81A", border: "1px solid #00D4C833" },
  ai_video:   { label: "AI Video",   color: "#00D4C8", bg: "#00D4C81A", border: "1px solid #00D4C833" },
};

function toPlatformKey(providerIdentifier: string): PlatformKey | null {
  const id = providerIdentifier.toLowerCase();
  if (id.includes("instagram")) return "ig";
  if (id.includes("tiktok"))    return "tk";
  if (id.includes("twitter") || id === "x") return "tw";
  if (id.includes("linkedin"))  return "li";
  if (id.includes("facebook"))  return "fb";
  if (id.includes("youtube"))   return "yt";
  if (id.includes("pinterest")) return "pt";
  return null;
}

function toStateTags(state: string): RecentPostTag[] {
  const s = state.toUpperCase();
  if (s === "PUBLISHED") return [{ label: "Live",      color: "#22D46B", bg: "#22D46B1F" }];
  if (s === "QUEUE")     return [{ label: "Scheduled", color: "#3B8BFF", bg: "#3B8BFF1F" }];
  return [];
}

const PostSkeleton = () => (
  <div className="flex items-start gap-3 py-3 rounded-lg px-2 -mx-2 animate-pulse">
    <div className="size-10 rounded-md bg-white/5 shrink-0" />
    <div className="flex-1 min-w-0 space-y-2">
      <div className="h-4 bg-white/5 rounded w-3/4" />
      <div className="h-3 bg-white/5 rounded w-1/2" />
    </div>
  </div>
);

interface PostRowProps {
  post: RecentPostsResponse["posts"][number];
  isLast: boolean;
}

function PostRow({ post, isLast }: PostRowProps) {
  const platform = toPlatformKey(post.integration.providerIdentifier);
  const PlatformIcon = platform ? PLATFORM_ICON[platform] : null;

  const tags: RecentPostTag[] = [
    ...(post.aiKinds ?? []).map(k => AI_KIND_TAGS[k]).filter(Boolean),
    ...toStateTags(post.state),
    ...(post.tags ?? []).map(t => ({ label: t, color: "#8A88A0", bg: "#5A587033" })),
  ];

  return (
    <div
      className="flex items-start gap-3 py-3 rounded-lg px-2 -mx-2 transition-colors duration-150 hover:bg-white/3 cursor-pointer"
      style={{ borderBottom: isLast ? "none" : "1px solid rgba(255,255,255,0.05)" }}
    >
      <div className="size-10 rounded-md border border-[#FFFFFF0F] shrink-0 flex items-center justify-center overflow-hidden" style={{ background: "#252538" }}>
        {PlatformIcon && <PlatformIcon className="size-5" style={{ color: "#F0EEF8" }} />}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[13px] leading-snug mb-2 line-clamp-2" style={{ color: "#f0eef8", fontFamily: "var(--font-sans)" }}>
          &ldquo;{post.title || "Untitled post"}&rdquo;
        </p>
        <div className="flex items-center gap-1.5 flex-wrap">
          {tags.filter(t => AI_TAG_ICONS[t.label]).map(t => (
            <img key={t.label} src={AI_TAG_ICONS[t.label]} alt={t.label} width={16} height={16} className="shrink-0" />
          ))}
          {tags.map(t => (
            <span
              key={t.label}
              className="text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{ color: t.color, background: t.bg, border: t.border, fontFamily: "var(--font-sans)" }}
            >
              {t.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecentPostsPage() {
  const router = useRouter();
  useBackButton(() => router.back());
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useApiQuery<RecentPostsResponse>(
    `/overview/recent-posts?filter=${filter}&limit=100`
  );

  const allPosts = data?.posts ?? [];
  const totalPages = Math.max(1, Math.ceil(allPosts.length / LIMIT));
  const posts = allPosts.slice((page - 1) * LIMIT, page * LIMIT);

  const handleFilterChange = (f: Filter) => {
    setFilter(f);
    setPage(1);
  };

  return (
    <div className="p-5 lg:p-6 flex flex-col gap-5 min-h-full" style={{ background: "#12121a" }}>


      <div className="rounded-xl border min-h-[calc(100vh-110px)] border-border p-5 flex flex-col gap-4" style={{ background: "#1c1c28" }}>

        <div className="flex items-center gap-2">
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => handleFilterChange(f.value)}
              className="px-3 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer transition-all"
              style={{
                fontFamily: "var(--font-sans)",
                background: filter === f.value ? "rgba(123,47,255,0.2)" : "rgba(255,255,255,0.04)",
                color:      filter === f.value ? "#B78FFF" : "#8A88A0",
                border:    `1px solid ${filter === f.value ? "rgba(123,47,255,0.4)" : "rgba(255,255,255,0.07)"}`,
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col flex-1">
          {isLoading ? (
            Array.from({ length: 5 }, (_, i) => <PostSkeleton key={i} />)
          ) : posts.length === 0 ? (
            <Empty
              title="No posts found."
              description="Try a different filter or check back later."
              py="py-12"
            />
          ) : (
            <>
              {posts.map((post, i) => (
                <PostRow key={post.id} post={post} isLast={i === posts.length - 1} />
              ))}

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-auto pt-6">
                  <button
                    onClick={() => setPage(p => p - 1)}
                    disabled={page === 1}
                    className="px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ fontFamily: "var(--font-sans)", background: "#1E1E2E", border: "1px solid rgba(255,255,255,0.1)", color: "#F0EEF8" }}
                  >
                    ← Prev
                  </button>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#8A88A0" }}>
                    {page} / {totalPages}
                  </span>
                  <button
                    onClick={() => setPage(p => p + 1)}
                    disabled={page === totalPages}
                    className="px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ fontFamily: "var(--font-sans)", background: "#1E1E2E", border: "1px solid rgba(255,255,255,0.1)", color: "#F0EEF8" }}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default withPageTitle("Recent Posts", RecentPostsPage, "View all your recent posts");
