"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import {
  MoreVertical,
  ExternalLink,
  Edit,
  Trash2,
  Search,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { useApiQuery } from "@/lib/api/useApi";
import { useSWRConfig } from "swr";
import { useDraftPostStore } from "@/lib/stores/draftPostStore";
import { PLATFORM_META } from "@/components/dashboard/accountCards";
import Dropdown from "@/components/ui/Dropdown";
import Empty from "@/components/ui/Empty";
import Table, { Column } from "@/components/ui/Table";
import Pagination from "@/components/ui/Pagination";
import toast from "react-hot-toast";
import type { RecentPostsResponse } from "@/types/overview";
import { deletePost } from "@/services/posts";
import DeleteConfirmDialog from "@/components/ui/DeleteConfirmDialog";
import EditCaptionDialog from "@/components/dashboard/EditCaptionDialog";

const PLATFORM_ICON_SRC: Record<string, string> = {
  instagram: "/icons/instagram.png",
  "instagram-standalone": "/icons/instagram.png",
  facebook: "/icons/facebook.png",
  x: "/icons/twitter.png",
  tiktok: "/icons/tiktok.png",
  youtube: "/icons/youtube.png",
  linkedin: "/icons/linkdin.png",
  "linkedin-page": "/icons/linkdin.png",
  pinterest: "/icons/pinterest.png",
};

const PLATFORM_OPTIONS = [
  { value: "all", label: "All Platforms" },
  { value: "instagram", label: "Instagram" },
  { value: "facebook", label: "Facebook" },
  { value: "x", label: "X (Twitter)" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "tiktok", label: "TikTok" },
  { value: "youtube", label: "YouTube" },
  { value: "pinterest", label: "Pinterest" },
];

type FilterValue = "all" | "schedule" | "active" | "draft";
type Post = RecentPostsResponse["posts"][number];

const LIMIT = 12;

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: "All Recent Post", value: "all" },
  { label: "Scheduled", value: "schedule" },
  { label: "Draft", value: "draft" },
  { label: "Live", value: "active" },
];

const STATE_STYLES: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  PUBLISHED: { label: "Live", color: "#22D46B", bg: "rgba(34,212,107,0.12)" },
  QUEUE: { label: "Scheduled", color: "#3B8BFF", bg: "rgba(59,139,255,0.12)" },
  ERROR: { label: "Failed", color: "#EF4444", bg: "rgba(239,68,68,0.12)" },
  DRAFT: { label: "Draft", color: "#F59E0B", bg: "rgba(245,158,11,0.10)" },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface ActionMenuProps {
  post: Post;
  isDeleting: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const THUMB_VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
const THUMB_DOC_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;

function PostPreviewCell({ post }: { post: Post }) {
  const [mediaError, setMediaError] = useState(false);
  const thumbnail = post.thumbnail;
  const isVideo = thumbnail ? THUMB_VIDEO_RE.test(thumbnail) : false;
  const isDoc = thumbnail ? THUMB_DOC_RE.test(thumbnail) : false;

  const fallback = (
    <div
      className="size-12 rounded-lg flex items-center justify-center shrink-0"
      style={{
        background: "var(--color-dark4)",
        border: "1px solid var(--color-border)",
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--color-placeholder)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    </div>
  );

  return (
    <div className="flex items-center gap-3">
      {thumbnail && !mediaError ? (
        isDoc ? (
          <div
            className="size-12 rounded-lg flex flex-col items-center justify-center gap-0.5 shrink-0"
            style={{
              background: "var(--color-dark4)",
              border: "1px solid var(--color-border)",
            }}
          >
            <span className="text-[18px] leading-none">
              {/\.pdf(\?|$)/i.test(thumbnail)
                ? "📄"
                : /\.pptx?(\?|$)/i.test(thumbnail)
                  ? "📊"
                  : "📝"}
            </span>
            <span
              className="text-[7px] font-bold uppercase"
              style={{ color: "var(--color-muted3)", fontFamily: "var(--font-sans)" }}
            >
              {/\.pdf(\?|$)/i.test(thumbnail)
                ? "PDF"
                : /\.pptx?(\?|$)/i.test(thumbnail)
                  ? "PPT"
                  : "DOC"}
            </span>
          </div>
        ) : isVideo ? (
          <div
            className="relative size-12 rounded-lg overflow-hidden shrink-0"
            style={{ border: "1px solid var(--color-border)" }}
          >
            <video
              src={thumbnail}
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
              onError={() => setMediaError(true)}
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="flex items-center justify-center rounded-full"
                style={{ width: 20, height: 20, background: "rgba(0,0,0,0.6)" }}
              >
                <svg width="7" height="7" viewBox="0 0 24 24" fill="#fff">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          <img
            src={thumbnail}
            alt="Post preview"
            className="size-12 rounded-lg object-cover shrink-0"
            style={{ border: "1px solid var(--color-border)" }}
            onError={() => setMediaError(true)}
          />
        )
      ) : (
        fallback
      )}
      <div className="flex-1 min-w-0 max-w-125">
        <p className="text-[13px] font-medium text-[var(--color-off-white)] leading-[1.4] line-clamp-2 wrap-break">
          {post.title || "Untitled post"}
        </p>
      </div>
    </div>
  );
}

function AccountWithPlatform({ post }: { post: Post }) {
  const [imgError, setImgError] = useState(false);
  const platformMeta = PLATFORM_META[post.integration.providerIdentifier];
  const iconSrc = PLATFORM_ICON_SRC[post.integration.providerIdentifier];
  const accountPicture = post.integration.picture;

  return (
    <div className="flex items-center gap-3">
      <div className="relative shrink-0">
        {accountPicture && !imgError ? (
          <img
            src={accountPicture}
            alt={post.integration.name}
            className="size-10 rounded-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="size-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
            style={{ background: "linear-gradient(135deg,var(--color-purple),#3B8BFF)" }}
          >
            {post.integration.name?.[0]?.toUpperCase() ?? "?"}
          </div>
        )}
        {iconSrc && (
          <img
            src={iconSrc}
            alt={post.integration.providerIdentifier}
            width={18}
            height={18}
            className="absolute -bottom-0.5 -right-0.5 object-contain rounded-full"
          />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p
          className="text-[13px] font-semibold whitespace-nowrap"
          style={{ color: "var(--color-off-white)" }}
        >
          {post.integration.name}
        </p>
        <p className="text-[11px]" style={{ color: "var(--color-muted3)" }}>
          {platformMeta?.label || post.integration.providerIdentifier}
        </p>
      </div>
    </div>
  );
}

function ActionMenu({ post, isDeleting, onEdit, onDelete }: ActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, right: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);
  const isLive = post.state.toUpperCase() === "PUBLISHED";

  const close = () => setIsOpen(false);

  const handleOpen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setMenuPos({
        top: rect.bottom + 4,
        right: window.innerWidth - rect.right,
      });
    }
    setIsOpen((v) => !v);
  };

  return (
    <div>
      <button
        ref={btnRef}
        onClick={handleOpen}
        disabled={isDeleting}
        className="p-1.5 rounded-md hover:bg-(--hover-subtle) transition-colors disabled:opacity-40"
      >
        <MoreVertical size={16} color="var(--color-muted3)" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-[50]" onClick={close} />
          <div
            className="fixed w-44 rounded-lg overflow-hidden z-[51]"
            style={{
              top: menuPos.top,
              right: menuPos.right,
              background: "var(--color-surface-800)",
              border: "1px solid var(--color-input-border)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
            }}
          >
            {isLive && post.releaseURL && (
              <a
                href={post.releaseURL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  close();
                }}
                className="flex items-center gap-2 px-3 py-2 hover:bg-(--hover-subtle) transition-colors"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 13,
                  color: "var(--color-off-white)",
                }}
              >
                <ExternalLink size={14} />
                View Live
              </a>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
                close();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 hover:bg-(--hover-subtle) transition-colors"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                color: "var(--color-off-white)",
              }}
            >
              <Edit size={14} />
              Edit
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
                close();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 hover:bg-(--hover-subtle) transition-colors"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                color: "#EF4444",
                borderTop: "1px solid var(--color-border)",
              }}
            >
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function MyContentPage() {
  const router = useRouter();
  const { mutate: globalMutate } = useSWRConfig();

  const [statusFilter, setStatusFilter] = useState<FilterValue>("all");
  const [platform, setPlatform] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deletingGroupId, setDeletingGroupId] = useState<string | null>(null);
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);
  const [editGroupId, setEditGroupId] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const apiUrl = [
    `/overview/recent-posts?page=${page}&limit=${LIMIT}`,
    statusFilter !== "all" ? `&filter=${statusFilter}` : "",
    platform !== "all" ? `&platform=${platform}` : "",
    debouncedSearch ? `&search=${encodeURIComponent(debouncedSearch)}` : "",
  ].join("");

  const { data, isLoading, mutate } = useApiQuery<RecentPostsResponse>(
    apiUrl,
    undefined,
    {
      refreshInterval: 30_000,
      revalidateOnFocus: false,
    },
  );

  const handleDelete = useCallback(
    async (post: Post) => {
      if (!post.group) return;
      try {
        setDeletingGroupId(post.group);
        await deletePost(post.group);
        await mutate();
        globalMutate(
          (key) =>
            typeof key === "string" &&
            key !== apiUrl &&
            (key.startsWith("/overview") || key.startsWith("/posts")),
        );
        setPostToDelete(null);
        toast.success("Post deleted successfully.");
      } catch {
        toast.error("Failed to delete post.");
      } finally {
        setDeletingGroupId(null);
      }
    },
    [mutate, globalMutate, apiUrl],
  );

  const handleEdit = useCallback(
    (post: Post) => {
      if (!post.group) return;
      if (post.state.toUpperCase() === "PUBLISHED") {
        setEditGroupId(post.group);
      } else {
        useDraftPostStore.getState().clearDraft();
        useDraftPostStore.getState().setEditGroupId(post.group);
        useDraftPostStore.getState().setEditPostIsLive(post.state.toUpperCase() === "DRAFT");
        useDraftPostStore.getState().setReturnPath("/my-content");
        router.push("/create-post");
      }
    },
    [router],
  );

  const posts = useMemo(
    () =>
      [...(data?.posts ?? [])].sort(
        (a, b) =>
          new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime(),
      ),
    [data],
  );
  const totalPages = data?.pages ?? 1;

  const handleFilterChange = useCallback((f: FilterValue) => {
    setStatusFilter(f);
    setPage(1);
  }, []);

  const handlePlatformChange = useCallback((v: string) => {
    setPlatform(v);
    setPage(1);
  }, []);

  const handleClear = useCallback(() => {
    setStatusFilter("all");
    setPlatform("all");
    setSearchQuery("");
    setPage(1);
  }, []);

  const hasActiveFilters =
    statusFilter !== "all" || platform !== "all" || searchQuery !== "";

  const columns = useMemo<Column<Post>[]>(
    () => [
      {
        key: "preview",
        header: "Post Preview",
        render: (post) => <PostPreviewCell post={post} />,
      },
      {
        key: "account",
        header: "Platform",
        render: (post) => <AccountWithPlatform post={post} />,
      },
      {
        key: "status",
        header: (
          <div className="pl-6 text-left">
            Status
          </div>
        ),
        render: (post) => {
          const state = STATE_STYLES[post.state.toUpperCase()] ?? {
            label: post.state,
            color: "var(--color-muted3)",
            bg: "rgba(138,136,160,0.12)",
          };

          return (
            <div className="pl-6">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                style={{
                  color: state.color,
                  background: state.bg,
                  border: `1px solid ${state.color}33`,
                }}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ background: state.color }}
                />
                {state.label}
              </span>
            </div>
          );
        },
      },
      {
        key: "date",
        header: "Date & Time",
        render: (post) => (
          <p
            className="text-[13px] whitespace-nowrap"
            style={{ color: "var(--color-off-white)" }}
          >
            {formatDate(post.publishDate)}
          </p>
        ),
      },
      {
        key: "actions",
        header: "Actions",
        render: (post) => (
          <div className="flex items-center">
            <ActionMenu
              post={post}
              isDeleting={deletingGroupId === post.group}
              onEdit={() => handleEdit(post)}
              onDelete={() => setPostToDelete(post)}
            />
          </div>
        ),
      },
    ],
    [deletingGroupId, handleEdit],
  );

  return (
    <div
      className="p-5 lg:p-6 flex flex-col gap-5 min-h-full"
      style={{ background: "var(--color-dark)" }}
    >
      <div className="w-full flex flex-col gap-5">
        <div
          className="rounded-xl border overflow-hidden flex flex-col min-h-[calc(100vh-180px)]"
          style={{ background: "var(--color-surface-800)", border: "1px solid var(--color-border)" }}
        >
          <div className="px-6 py-4 flex flex-wrap items-center gap-3" style={{ borderBottom: "1px solid var(--color-border)" }}>
            <div className="flex items-center gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => handleFilterChange(f.value)}
                  className="whitespace-nowrap px-3 py-2 rounded-md text-[12px] font-semibold transition-all cursor-pointer"
                  style={{
                    fontFamily: "var(--font-sans)",
                    background: statusFilter === f.value
                      ? "linear-gradient(106.53deg, var(--color-purple) 0%, var(--color-purple-dark) 100%)"
                      : "transparent",
                    color: statusFilter === f.value ? "#ffffff" : "var(--color-muted3)",
                    border: statusFilter === f.value
                      ? "1px solid var(--color-purple)"
                      : "1px solid var(--color-border2)",
                  }}
                  onMouseEnter={(e) => {
                    if (statusFilter !== f.value) {
                      e.currentTarget.style.background = "color-mix(in srgb,var(--color-purple) 8%,transparent)";
                      e.currentTarget.style.borderColor = "color-mix(in srgb,var(--color-purple) 35%,transparent)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (statusFilter !== f.value) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.borderColor = "var(--color-border2)";
                    }
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 ml-auto w-full sm:w-auto flex-wrap sm:flex-nowrap">
              <div className="w-full sm:w-40">
                <Dropdown
                  options={PLATFORM_OPTIONS}
                  value={platform}
                  onChange={handlePlatformChange}
                  isActive={platform !== "all"}
                />
              </div>

              <div className="relative w-full sm:w-56">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "var(--color-placeholder)" }}
                />
                <input
                  type="text"
                  placeholder="Search posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-8 py-2 rounded-lg text-[12px] outline-none transition-all"
                  style={{
                    fontFamily: "var(--font-sans)",
                    background: "var(--color-dark4)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-off-white)",
                  }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
                  >
                    <X size={13} style={{ color: "var(--color-muted3)" }} />
                  </button>
                )}
              </div>

              <button
                onClick={handleClear}
                disabled={!hasActiveFilters}
                className="whitespace-nowrap px-3 py-2 rounded-lg text-[12px] font-semibold transition-all disabled:cursor-not-allowed"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: hasActiveFilters ? "#EF4444" : "var(--color-muted3)",
                  border: `1px solid ${hasActiveFilters ? "rgba(239,68,68,0.25)" : "var(--color-border2)"}`,
                  background: hasActiveFilters
                    ? "rgba(239,68,68,0.08)"
                    : "var(--color-border)",
                }}
              >
                Clear
              </button>
            </div>
          </div>

          <Table
            columns={columns}
            data={posts}
            isLoading={isLoading}
            emptyState={
              <Empty
                title="No posts found"
                description={
                  searchQuery || platform !== "all"
                    ? "Try adjusting your search or filters"
                    : "Create your first post to get started"
                }
                py="py-0"
              />
            }
          />

          {!isLoading && posts.length > 0 && (
            <div className="mt-auto">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </div>
          )}
        </div>
      </div>

      <DeleteConfirmDialog
        open={!!postToDelete}
        title="Delete Post"
        isDeleting={!!deletingGroupId}
        onClose={() => setPostToDelete(null)}
        onConfirm={() => handleDelete(postToDelete!)}
      />

      <EditCaptionDialog
        open={!!editGroupId}
        groupId={editGroupId}
        onClose={() => setEditGroupId(null)}
        onSuccess={() => void mutate()}
      />
    </div>
  );
}

export default withPageTitle(
  "My Content",
  MyContentPage,
  "Manage and review all your published content and drafts.",
);
