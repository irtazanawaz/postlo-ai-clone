"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Eye, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import { useApiQuery } from "@/lib/api/useApi";
import { useSWRConfig } from "swr";
import { useDraftPostStore } from "@/lib/stores/draftPostStore";
import Dropdown from "@/components/ui/Dropdown";
import Empty from "@/components/ui/Empty";
import Table, { Column } from "@/components/ui/Table";
import Pagination from "@/components/ui/Pagination";
import PostDetailsDrawer from "@/components/dashboard/PostDetailsDrawer";
import toast from "react-hot-toast";
import type { GroupedPostsResponse } from "@/types/overview";
import { deletePost, deletePostsFromGroup } from "@/services/posts";
import DeleteConfirmDialog from "@/components/ui/DeleteConfirmDialog";
import EditCaptionDialog from "@/components/dashboard/EditCaptionDialog";
import PlatformEditStatusDialog, { isPlatformEditable } from "@/components/dashboard/PlatformEditStatusDialog";
import PlatformDeleteResultDialog, { isPlatformDeletable, type PlatformDeleteEntry } from "@/components/dashboard/PlatformDeleteResultDialog";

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

const LIMIT = 12;

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: "All Post", value: "all" },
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

interface PostGroup {
  id: string;
  groupId: string;
  title: string;
  thumbnail?: string;
  createdAt: string;
  platforms: PlatformPost[];
  totalPlatforms: number;
  publishedCount: number;
  scheduledCount: number;
  failedCount: number;
  draftCount: number;
}

interface PlatformPost {
  id: string;
  platform: string;
  platformName: string;
  accountName: string;
  accountPicture?: string;
  status: string;
  publishedAt?: string;
  scheduledAt?: string;
  liveUrl?: string;
  error?: string;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const THUMB_VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
const THUMB_DOC_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;

function resolveIntegrationState(
  integration: GroupedPostsResponse["posts"][number]["integrations"][number],
  groupState: string,
): string {
  // Use per-integration state when the backend provides it (new batch API)
  if (integration.state) return integration.state.toUpperCase();
  // Fallback: releaseURL present means the post was published
  if (integration.releaseURL) return "PUBLISHED";
  // Fallback: group-level state (old API / single-state groups)
  return groupState.toUpperCase();
}

function transformGroupedPosts(
  groupedPosts: GroupedPostsResponse["posts"],
): PostGroup[] {
  const groups = new Map<string, PostGroup>();

  groupedPosts.forEach((post) => {
    const groupId = post.group;
    const groupState = post.state.toUpperCase();

    post.integrations.forEach((integration) => {
      const state = resolveIntegrationState(integration, groupState);
      const rowKey = `${groupId}__${state}`;

      if (!groups.has(rowKey)) {
        groups.set(rowKey, {
          id: rowKey,
          groupId: groupId,
          title: integration.content || post.title || "Untitled post",
          thumbnail: post.thumbnail || undefined,
          createdAt: post.publishDate,
          platforms: [],
          totalPlatforms: 0,
          publishedCount: 0,
          scheduledCount: 0,
          failedCount: 0,
          draftCount: 0,
        });
      }

      const group = groups.get(rowKey)!;

      group.platforms.push({
        id: integration.postId,
        platform: integration.providerIdentifier,
        platformName:
          integration.providerIdentifier.charAt(0).toUpperCase() +
          integration.providerIdentifier.slice(1),
        accountName: integration.name,
        accountPicture: integration.picture || undefined,
        status: state,
        publishedAt: state === "PUBLISHED" ? post.publishDate : undefined,
        scheduledAt: state === "QUEUE" ? post.publishDate : undefined,
        liveUrl: integration.releaseURL || undefined,
      });

      switch (state) {
        case "PUBLISHED":
          group.publishedCount++;
          break;
        case "QUEUE":
          group.scheduledCount++;
          break;
        case "ERROR":
          group.failedCount++;
          break;
        case "DRAFT":
          group.draftCount++;
          break;
      }

      group.totalPlatforms = group.platforms.length;
    });
  });

  return Array.from(groups.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

function PostPreviewCell({ postGroup }: { postGroup: PostGroup }) {
  const [mediaError, setMediaError] = useState(false);
  const thumbnail = postGroup.thumbnail;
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
              style={{
                color: "var(--color-muted3)",
                fontFamily: "var(--font-sans)",
              }}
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
          {postGroup.title || "Untitled post"}
        </p>
      </div>
    </div>
  );
}

function PlatformIconsCell({ postGroup }: { postGroup: PostGroup }) {
  const visibleAccounts = postGroup.platforms.slice(0, 3);
  const remainingCount = postGroup.totalPlatforms - visibleAccounts.length;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <div className="flex items-center -space-x-3">
          {visibleAccounts.map((account, index) => {
            const platformIcon = PLATFORM_ICON_SRC[account.platform];
            return (
              <div
                key={account.id}
                className="relative shrink-0"
                style={{ zIndex: visibleAccounts.length - index }}
              >
                {account.accountPicture ? (
                  <img
                    src={account.accountPicture}
                    alt={account.accountName}
                    className="size-8 rounded-full object-cover border-2 border-[var(--color-surface-800)]"
                  />
                ) : (
                  <div
                    className="size-8 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-[var(--color-surface-800)]"
                    style={{
                      background:
                        "linear-gradient(135deg,var(--color-primary),#3B8BFF)",
                    }}
                  >
                    {account.accountName?.[0]?.toUpperCase() ?? "?"}
                  </div>
                )}
                {platformIcon && (
                  <img
                    src={platformIcon}
                    alt={account.platform}
                    width={12}
                    height={12}
                    className="absolute -bottom-0.5 right-0.5 object-contain rounded-full border border-[var(--color-surface-800)]"
                  />
                )}
              </div>
            );
          })}
          {remainingCount > 0 && (
            <div
              className="size-8 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-[var(--color-surface-800)]"
              style={{
                background: "var(--color-primary)",
                color: "#fff",
                zIndex: 0,
              }}
            >
              +{remainingCount}
            </div>
          )}
        </div>
      </div>

      <div>
        <p
          className="text-[13px] font-medium"
          style={{ color: "var(--color-off-white)" }}
        >
          {postGroup.totalPlatforms} Account
          {postGroup.totalPlatforms !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
}

function StatusCell({ postGroup }: { postGroup: PostGroup }) {
  const statusColor =
    postGroup.publishedCount > 0
      ? STATE_STYLES.PUBLISHED
      : postGroup.scheduledCount > 0
        ? STATE_STYLES.QUEUE
        : postGroup.failedCount > 0
          ? STATE_STYLES.ERROR
          : STATE_STYLES.DRAFT;

  return (
    <div className="pl-6">
      <span
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
        style={{
          color: statusColor.color,
          background: statusColor.bg,
          border: `1px solid ${statusColor.color}33`,
        }}
      >
        <span
          className="size-1.5 rounded-full"
          style={{ background: statusColor.color }}
        />
        {statusColor.label}
      </span>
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
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  const [postToDelete, setPostToDelete] = useState<PostGroup | null>(null);
  const [editGroupId, setEditGroupId] = useState<string | null>(null);
  const [selectedPostGroup, setSelectedPostGroup] = useState<PostGroup | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editStatusPostGroup, setEditStatusPostGroup] = useState<PostGroup | null>(null);
  const [pendingEditAction, setPendingEditAction] = useState<(() => void) | null>(null);
  const [deletePending, setDeletePending] = useState<{ postGroup: PostGroup; selectedPlatforms?: string[] } | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const apiUrl = [
    `/overview/grouped-posts?page=${page}&limit=${LIMIT}`,
    statusFilter !== "all" ? `&filter=${statusFilter}` : "",
    platform !== "all" ? `&platform=${platform}` : "",
    debouncedSearch ? `&search=${encodeURIComponent(debouncedSearch)}` : "",
  ].join("");

  const { data, isLoading, mutate } = useApiQuery<GroupedPostsResponse>(
    apiUrl,
    undefined,
    {
      refreshInterval: 30_000,
      revalidateOnFocus: false,
    },
  );

  const handleDelete = useCallback(
    async (postGroup: PostGroup, selectedPlatforms?: string[]) => {
      try {
        setDeletingGroupId(postGroup.groupId);

        if (selectedPlatforms && selectedPlatforms.length > 0) {
          const response = await deletePostsFromGroup(
            postGroup.groupId,
            selectedPlatforms,
          );

          if (response.success) {
            toast.success(
              response.message ||
                `${response.deletedCount} post(s) deleted successfully.`,
            );
          } else {
            toast.error(
              `Failed to delete posts. ${response.message || "Please try again."}`,
            );
          }
        } else {
          await deletePost(postGroup.groupId);
          toast.success("Post deleted successfully.");
        }

        await mutate();
        globalMutate(
          (key) =>
            typeof key === "string" &&
            key !== apiUrl &&
            (key.startsWith("/overview") || key.startsWith("/posts")),
        );
        setPostToDelete(null);
        setDrawerOpen(false);
        setDeletePending(null);
      } catch (error) {
        console.error("Delete error:", error);
        toast.error("Failed to delete post.");
      } finally {
        setDeletingGroupId(null);
      }
    },
    [mutate, globalMutate, apiUrl],
  );

  const doEdit = useCallback(
    (postGroup: PostGroup, selectedPlatforms?: string[]) => {
      setEditingGroupId(postGroup.groupId);
      try {
        if (selectedPlatforms && selectedPlatforms.length > 0) {
          // Edit specific platforms - all at once, not one by one
          const firstPlatform = postGroup.platforms.find((p) =>
            selectedPlatforms.includes(p.id),
          );
          if (firstPlatform?.status.toUpperCase() === "PUBLISHED") {
            setEditGroupId(postGroup.groupId);
          } else {
            // Navigate to create-post with selected platforms for bulk edit
            useDraftPostStore.getState().clearDraft();
            useDraftPostStore.getState().setEditGroupId(postGroup.groupId);
            useDraftPostStore.getState().setEditPostIds(selectedPlatforms);
            useDraftPostStore
              .getState()
              .setEditPostIsLive(
                firstPlatform?.status.toUpperCase() !== "DRAFT",
              );
            useDraftPostStore.getState().setReturnPath("/my-content");
            router.push("/create-post");
          }
        } else {
          // Edit entire group — no postId filter, show all
          const hasPublished = postGroup.platforms.some(
            (p) => p.status.toUpperCase() === "PUBLISHED",
          );
          if (hasPublished) {
            setEditGroupId(postGroup.groupId);
          } else {
            useDraftPostStore.getState().clearDraft();
            useDraftPostStore.getState().setEditGroupId(postGroup.groupId);
            useDraftPostStore.getState().setEditPostIsLive(false);
            useDraftPostStore.getState().setReturnPath("/my-content");
            router.push("/create-post");
          }
        }
        setDrawerOpen(false);
      } finally {
        setEditingGroupId(null);
      }
    },
    [router],
  );

  const handleEdit = useCallback(
    (postGroup: PostGroup, selectedPlatforms?: string[]) => {
      const platformsToEdit = selectedPlatforms
        ? postGroup.platforms.filter((p) => selectedPlatforms.includes(p.id))
        : postGroup.platforms;

      const allUnpublished = platformsToEdit.every((p) => {
        const s = p.status.toUpperCase();
        return s === "DRAFT" || s === "QUEUE";
      });

      if (!allUnpublished) {
        const hasNonEditable = platformsToEdit.some(
          (p) => !isPlatformEditable(p.platform),
        );
        if (hasNonEditable) {
          setEditStatusPostGroup(postGroup);
          setPendingEditAction(() => () => doEdit(postGroup, selectedPlatforms));
          return;
        }
      }

      doEdit(postGroup, selectedPlatforms);
    },
    [doEdit],
  );

  const handleOpenDetails = useCallback((postGroup: PostGroup) => {
    setSelectedPostGroup(postGroup);
    setDrawerOpen(true);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setDrawerOpen(false);
    setSelectedPostGroup(null);
  }, []);

  const posts = useMemo(
    () =>
      [...(data?.posts ?? [])].sort(
        (a, b) =>
          new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime(),
      ),
    [data],
  );

  const postGroups = useMemo(() => transformGroupedPosts(posts), [posts]);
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

  const columns = useMemo<Column<PostGroup>[]>(
    () => [
      {
        key: "preview",
        header: "Post Preview",
        render: (postGroup) => <PostPreviewCell postGroup={postGroup} />,
      },
      {
        key: "platforms",
        header: "Platforms",
        render: (postGroup) => <PlatformIconsCell postGroup={postGroup} />,
      },
      {
        key: "status",
        header: <div className="pl-6 text-left">Status</div>,
        render: (postGroup) => <StatusCell postGroup={postGroup} />,
      },
      {
        key: "date",
        header: "Date & Time",
        render: (postGroup) => (
          <p
            className="text-[13px] whitespace-nowrap"
            style={{ color: "var(--color-off-white)" }}
          >
            {formatDate(postGroup.createdAt)}
          </p>
        ),
      },
      {
        key: "actions",
        header: "Actions",
        render: (postGroup) => (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleOpenDetails(postGroup);
            }}
            className="p-2 rounded-lg transition-opacity hover:opacity-70 cursor-pointer"
            style={{
              background:
                "color-mix(in srgb,var(--color-primary) 12%,transparent)",
              border:
                "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
            }}
            title="View Details"
          >
            <Eye size={15} style={{ color: "var(--color-primary-soft)" }} />
          </button>
        ),
      },
    ],
    [handleOpenDetails],
  );

  return (
    <div
      className="p-5 lg:p-6 flex flex-col gap-5 min-h-full"
      style={{ background: "var(--color-dark)" }}
    >
      <div className="w-full flex flex-col gap-5">
        <div
          className="rounded-xl border overflow-hidden flex flex-col min-h-[calc(100vh-180px)]"
          style={{
            background: "var(--color-surface-800)",
            border: "1px solid var(--color-border)",
          }}
        >
          <div
            className="px-6 py-4 flex flex-wrap items-center gap-3"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <div className="flex items-center gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => handleFilterChange(f.value)}
                  className="whitespace-nowrap px-3 py-2 rounded-md text-[12px] font-semibold transition-all cursor-pointer"
                  style={{
                    fontFamily: "var(--font-sans)",
                    background:
                      statusFilter === f.value
                        ? "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)"
                        : "transparent",
                    color:
                      statusFilter === f.value
                        ? "#ffffff"
                        : "var(--color-muted3)",
                    border:
                      statusFilter === f.value
                        ? "1px solid var(--color-primary)"
                        : "1px solid var(--color-border2)",
                  }}
                  onMouseEnter={(e) => {
                    if (statusFilter !== f.value) {
                      e.currentTarget.style.background =
                        "color-mix(in srgb,var(--color-primary) 8%,transparent)";
                      e.currentTarget.style.borderColor =
                        "color-mix(in srgb,var(--color-primary) 35%,transparent)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (statusFilter !== f.value) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.borderColor =
                        "var(--color-border2)";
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
            data={postGroups}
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

          {!isLoading && postGroups.length > 0 && (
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

      <PostDetailsDrawer
        open={drawerOpen}
        postGroup={selectedPostGroup}
        onClose={handleCloseDrawer}
        onEditPost={(selectedPlatforms) =>
          handleEdit(selectedPostGroup!, selectedPlatforms)
        }
        onDeletePost={(selectedPlatforms) => {
          setDeletePending({ postGroup: selectedPostGroup!, selectedPlatforms });
        }}
        isDeleting={deletingGroupId === selectedPostGroup?.groupId}
        isEditing={editingGroupId === selectedPostGroup?.groupId}
      />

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

      <PlatformEditStatusDialog
        open={!!editStatusPostGroup}
        onClose={() => { setEditStatusPostGroup(null); setPendingEditAction(null); }}
        platforms={editStatusPostGroup?.platforms.map((p) => ({
          id: p.id,
          platform: p.platform,
          platformName: p.platformName,
          accountName: p.accountName,
        })) ?? []}
        onProceed={() => {
          setEditStatusPostGroup(null);
          pendingEditAction?.();
          setPendingEditAction(null);
        }}
      />

      <PlatformDeleteResultDialog
        open={!!deletePending}
        onClose={() => setDeletePending(null)}
        platforms={deletePending?.postGroup.platforms.map((p) => ({
          id: p.id,
          platform: p.platform,
          platformName: p.platformName,
        })) ?? []}
        isDeleting={!!deletingGroupId}
        allUnpublished={deletePending?.postGroup.platforms.every((p) => {
          const s = p.status.toUpperCase();
          return s === "DRAFT" || s === "QUEUE";
        })}
        onConfirm={() => {
          if (deletePending) handleDelete(deletePending.postGroup, deletePending.selectedPlatforms);
        }}
      />
    </div>
  );
}

export default withPageTitle(
  "My Content",
  MyContentPage,
  "Manage and review all your published content and drafts.",
);
