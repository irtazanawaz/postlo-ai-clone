"use client";

import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import toast from "react-hot-toast";
import Dialog from "@/components/ui/Dialog";
import { AIRewriteButton, AIRewritePanel } from "@/components/ui/AIRewritePanel";
import { getPostGroup, updatePost } from "@/services/posts";
import { rewriteCaptionAction } from "@/actions/aiPost";
import type { PostDetailResponse, UpdatePostPayload, PostSettings } from "@/types/posts";

export interface EditCaptionDialogProps {
  open: boolean;
  onClose: () => void;
  groupId: string | null;
  onSuccess: () => void;
}

function buildUpdatePayload(
  detail: PostDetailResponse,
  newCaption: string,
): UpdatePostPayload {
  const firstPost = detail.posts[0];
  const state = firstPost.state.toUpperCase();
  const type =
    state === "QUEUE" ? "schedule" : state === "DRAFT" ? "draft" : "now";

  return {
    type,
    shortLink: false,
    date: firstPost.publishDate,
    tags: [],
    posts: detail.posts.map((p) => {
      let settings: PostSettings = {};
      try {
        settings = JSON.parse(p.settings) as PostSettings;
      } catch {
        // malformed JSON — send empty settings
      }
      return {
        integration: { id: p.integration.id },
        settings,
        value: [
          {
            content: newCaption,
            image: p.image.map((img) => ({
              id: img.id,
              path: img.path,
              alt: img.alt,
              thumbnail: img.thumbnail,
              thumbnailTimestamp: 0,
              type: img.type as "image" | "video" | "document",
            })),
          },
        ],
      };
    }),
  };
}

export default function EditCaptionDialog({
  open,
  onClose,
  groupId,
  onSuccess,
}: EditCaptionDialogProps) {
  const [detail, setDetail] = useState<PostDetailResponse | null>(null);
  const [caption, setCaption] = useState("");
  const [isFetching, setIsFetching] = useState(false);
  const [isRewriting, setIsRewriting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !groupId) return;
    setDetail(null);
    setCaption("");
    setSuggestion(null);
    setIsFetching(true);
    getPostGroup(groupId)
      .then((data) => {
        setDetail(data);
        setCaption(data.posts[0]?.content ?? "");
      })
      .catch(() => toast.error("Failed to load post."))
      .finally(() => setIsFetching(false));
  }, [open, groupId]);

  const handleRewrite = async () => {
    if (!caption.trim()) return;
    setIsRewriting(true);
    try {
      const rewritten = await rewriteCaptionAction(caption);
      setSuggestion(rewritten);
    } catch {
      toast.error("AI rewrite failed. Please try again.");
    } finally {
      setIsRewriting(false);
    }
  };

  const handleSave = async () => {
    if (!detail || !groupId || !caption.trim()) return;
    setIsSaving(true);
    try {
      await updatePost(groupId, buildUpdatePayload(detail, caption));
      toast.success("Caption updated successfully.");
      onSuccess();
      onClose();
    } catch {
      toast.error("Failed to update caption.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} title="Edit Post Content" maxWidth={480}>
      {isFetching ? (
        <div className="flex items-center justify-center py-14">
          <div className="size-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {/* Textarea with AI Rewrite button pinned inside at the bottom */}
          <div
            className="rounded-xl overflow-hidden"
            style={{
              background: "var(--color-dark4)",
              border: "1px solid var(--color-border)",
              transition: "border-color 0.15s",
            }}
            onFocusCapture={(e) =>
              ((e.currentTarget as HTMLDivElement).style.borderColor =
                "color-mix(in srgb,var(--color-primary) 40%,transparent)")
            }
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node))
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "var(--color-border)";
            }}
          >
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={7}
              disabled={isSaving}
              className="w-full resize-none outline-none bg-transparent disabled:opacity-60"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                color: "var(--color-off-white)",
                lineHeight: 1.65,
                padding: "10px 14px",
              }}
            />
            <div
              className="flex justify-start px-3 py-1.5"
              style={{ borderTop: "1px solid var(--color-border)" }}
            >
              <AIRewriteButton
                isRewriting={isRewriting}
                onClick={handleRewrite}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving || isRewriting || !caption.trim()}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "var(--color-on-primary)",
              boxShadow: "0 4px 20px rgba(123,47,255,0.35)",
            }}
          >
            <Save size={14} />
            {isSaving ? "Saving…" : "Update Caption"}
          </button>
        </div>
      )}

      <AIRewritePanel
        open={!!suggestion}
        suggestion={suggestion}
        onUse={(text) => {
          setCaption(text);
          setSuggestion(null);
        }}
        onDiscard={() => setSuggestion(null)}
      />
    </Dialog>
  );
}
