"use client";

import { useState, useEffect } from "react";
import { X, Check, Edit, Trash2, ExternalLink } from "lucide-react";
import { PLATFORM_META } from "@/components/dashboard/accountCards";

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

const STATE_STYLES: Record<string, { label: string; color: string; bg: string }> = {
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

interface PostDetailsDrawerProps {
  open: boolean;
  postGroup: PostGroup | null;
  onClose: () => void;
  onEditPost: (selectedPlatforms: string[]) => void;
  onDeletePost: (selectedPlatforms: string[]) => void;
  isDeleting?: boolean;
  isEditing?: boolean;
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

export default function PostDetailsDrawer({
  open,
  postGroup,
  onClose,
  onEditPost,
  onDeletePost,
  isDeleting = false,
  isEditing = false,
}: PostDetailsDrawerProps) {
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<string>>(new Set());
  const [selectAll, setSelectAll] = useState(false);

  useEffect(() => {
    if (!open) {
      setSelectedPlatforms(new Set());
      setSelectAll(false);
    }
  }, [open]);

  useEffect(() => {
    if (!postGroup) return;
    const allSelected = postGroup.platforms.every(p => selectedPlatforms.has(p.id));
    const noneSelected = postGroup.platforms.every(p => !selectedPlatforms.has(p.id));
    setSelectAll(allSelected && !noneSelected);
  }, [selectedPlatforms, postGroup]);

  const handleSelectAll = () => {
    if (!postGroup) return;
    if (selectAll) {
      setSelectedPlatforms(new Set());
    } else {
      setSelectedPlatforms(new Set(postGroup.platforms.map(p => p.id)));
    }
  };

  const handlePlatformToggle = (platformId: string) => {
    const newSelected = new Set(selectedPlatforms);
    if (newSelected.has(platformId)) {
      newSelected.delete(platformId);
    } else {
      newSelected.add(platformId);
    }
    setSelectedPlatforms(newSelected);
  };

  const handleEditPost = () => {
    if (selectedPlatforms.size === 0 || !postGroup) return;
    
    // Only allow edit when ALL platforms are selected
    if (selectedPlatforms.size === postGroup.platforms.length) {
      onEditPost([...selectedPlatforms]);
    }
  };

  const handleDeletePost = () => {
    if (selectedPlatforms.size === 0) return;
    
    // Delete by array of IDs (supports bulk deletion)
    onDeletePost([...selectedPlatforms]);
  };

  if (!open || !postGroup) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className="fixed right-0 top-0 h-full w-full max-w-md z-50 flex flex-col"
        style={{
          background: "var(--color-dark3)",
          border: "1px solid var(--color-border)",
          boxShadow: "0 0 32px rgba(0,0,0,0.6)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-6 shrink-0"
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          <div>
            <h2
              className="text-lg font-semibold mb-1"
              style={{
                fontFamily: "var(--font-sans)",
                color: "var(--color-off-white)",
              }}
            >
              Post Details
            </h2>
            <p
              className="text-sm"
              style={{
                fontFamily: "var(--font-sans)",
                color: "var(--color-muted3)",
              }}
            >
              {formatDate(postGroup.createdAt)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-(--hover-subtle) transition-colors"
          >
            <X size={20} color="var(--color-muted3)" />
          </button>
        </div>

        {/* Post Preview */}
        <div className="p-6 shrink-0" style={{ borderBottom: "1px solid var(--color-border)" }}>
          <div className="flex items-center gap-4">
            {postGroup.thumbnail ? (
              (() => {
                const isVideo = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i.test(postGroup.thumbnail);
                const isDoc = /\.(pdf|docx?|pptx?)(\?|$)/i.test(postGroup.thumbnail);
                
                if (isDoc) {
                  return (
                    <div
                      className="size-16 rounded-lg flex flex-col items-center justify-center gap-0.5 shrink-0"
                      style={{
                        background: "var(--color-dark4)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      <span className="text-[24px] leading-none">
                        {/\.pdf(\?|$)/i.test(postGroup.thumbnail)
                          ? "📄"
                          : /\.pptx?(\?|$)/i.test(postGroup.thumbnail)
                            ? "📊"
                            : "📝"}
                      </span>
                      <span
                        className="text-[8px] font-bold uppercase"
                        style={{ color: "var(--color-muted3)", fontFamily: "var(--font-sans)" }}
                      >
                        {/\.pdf(\?|$)/i.test(postGroup.thumbnail)
                          ? "PDF"
                          : /\.pptx?(\?|$)/i.test(postGroup.thumbnail)
                            ? "PPT"
                            : "DOC"}
                      </span>
                    </div>
                  );
                } else if (isVideo) {
                  return (
                    <div
                      className="relative size-16 rounded-lg overflow-hidden shrink-0"
                      style={{ border: "1px solid var(--color-border)" }}
                    >
                      <video
                        src={postGroup.thumbnail}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div
                          className="flex items-center justify-center rounded-full"
                          style={{ width: 24, height: 24, background: "rgba(0,0,0,0.6)" }}
                        >
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="#fff">
                            <polygon points="5,3 19,12 5,21" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  );
                } else {
                  return (
                    <img
                      src={postGroup.thumbnail}
                      alt="Post preview"
                      className="size-16 rounded-lg object-cover shrink-0"
                      style={{ border: "1px solid var(--color-border)" }}
                    />
                  );
                }
              })()
            ) : (
              <div
                className="size-16 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  background: "var(--color-dark4)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-placeholder)"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p
                className="text-sm font-medium line-clamp-3"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: "var(--color-off-white)",
                  lineHeight: 1.4,
                }}
              >
                {postGroup.title || "Untitled post"}
              </p>
            </div>
          </div>
        </div>

        {/* Platforms Header */}
        <div
          className="flex items-center justify-between px-6 py-4 shrink-0"
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          <h3
            className="text-sm font-semibold"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--color-off-white)",
            }}
          >
            Platforms ({postGroup.platforms.length} Accounts)
          </h3>
          <button
            onClick={handleSelectAll}
            className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--color-purple-soft)",
            }}
          >
            <div
              className="size-5 rounded border flex items-center justify-center"
              style={{
                background: selectAll ? "var(--color-purple)" : "transparent",
                borderColor: selectAll ? "var(--color-purple)" : "var(--color-muted3)",
                borderWidth: "1.5px",
              }}
            >
              {selectAll && <Check size={14} color="#fff" />}
            </div>
            Select All
          </button>
        </div>

        {/* Platforms List */}
        <div className="flex-1 overflow-y-auto">
          {postGroup.platforms.map((platform) => {
            const isSelected = selectedPlatforms.has(platform.id);
            const state = STATE_STYLES[platform.status.toUpperCase()] ?? {
              label: platform.status,
              color: "var(--color-muted3)",
              bg: "rgba(138,136,160,0.12)",
            };
            const iconSrc = PLATFORM_ICON_SRC[platform.platform];

            return (
              <div
                key={platform.id}
                className="flex items-center gap-4 p-4 hover:bg-(--hover-subtle) transition-colors cursor-pointer"
                style={{ borderBottom: "1px solid var(--color-border)" }}
                onClick={() => handlePlatformToggle(platform.id)}
              >
                {/* Checkbox */}
                <div
                  className="size-5 rounded border flex items-center justify-center shrink-0"
                  style={{
                    background: isSelected ? "var(--color-purple)" : "transparent",
                    borderColor: isSelected ? "var(--color-purple)" : "var(--color-muted3)",
                    borderWidth: "1.5px",
                  }}
                >
                  {isSelected && <Check size={14} color="#fff" />}
                </div>

                {/* Platform Info */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="relative shrink-0">
                    {platform.accountPicture ? (
                      <img
                        src={platform.accountPicture}
                        alt={platform.accountName}
                        className="size-10 rounded-full object-cover"
                      />
                    ) : (
                      <div
                        className="size-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                        style={{ background: "linear-gradient(135deg,var(--color-purple),#3B8BFF)" }}
                      >
                        {platform.accountName?.[0]?.toUpperCase() ?? "?"}
                      </div>
                    )}
                    {iconSrc && (
                      <img
                        src={iconSrc}
                        alt={platform.platform}
                        width={16}
                        height={16}
                        className="absolute -bottom-0.5 -right-0.5 object-contain rounded-full"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-semibold truncate"
                      style={{
                        fontFamily: "var(--font-sans)",
                        color: "var(--color-off-white)",
                      }}
                    >
                      {platform.platformName}
                    </p>
                    <p
                      className="text-xs truncate"
                      style={{
                        fontFamily: "var(--font-sans)",
                        color: "var(--color-muted3)",
                      }}
                    >
                      {platform.accountName}
                    </p>
                  </div>
                </div>

                {/* Status */}
                <div className="shrink-0">
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-semibold"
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
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div
          className="grid grid-cols-2 gap-3 p-6 shrink-0"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          <button
            onClick={handleEditPost}
            disabled={!postGroup || selectedPlatforms.size !== postGroup.platforms.length || isEditing || isDeleting}
            className="flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              fontFamily: "var(--font-sans)",
              background: postGroup && selectedPlatforms.size === postGroup.platforms.length && !isEditing && !isDeleting
                ? "var(--color-purple)" 
                : "var(--color-dark4)",
              color: postGroup && selectedPlatforms.size === postGroup.platforms.length && !isEditing && !isDeleting ? "#fff" : "var(--color-muted3)",
              border: `1px solid ${postGroup && selectedPlatforms.size === postGroup.platforms.length && !isEditing && !isDeleting ? "var(--color-purple)" : "var(--color-border)"}`,
            }}
          >
            {isEditing ? (
              <>
                <div className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Editing...
              </>
            ) : (
              <>
                <Edit size={16} />
                Edit All
              </>
            )}
          </button>
          <button
            onClick={handleDeletePost}
            disabled={selectedPlatforms.size === 0 || isDeleting || isEditing}
            className="flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              fontFamily: "var(--font-sans)",
              background: selectedPlatforms.size > 0 && !isDeleting && !isEditing
                ? "rgba(239,68,68,0.1)" 
                : "var(--color-dark4)",
              color: selectedPlatforms.size > 0 && !isDeleting && !isEditing ? "#EF4444" : "var(--color-muted3)",
              border: `1px solid ${selectedPlatforms.size > 0 && !isDeleting && !isEditing ? "rgba(239,68,68,0.3)" : "var(--color-border)"}`,
            }}
          >
            {isDeleting ? (
              <>
                <div className="size-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={16} />
                Delete {selectedPlatforms.size > 1 ? `(${selectedPlatforms.size})` : ''}
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}