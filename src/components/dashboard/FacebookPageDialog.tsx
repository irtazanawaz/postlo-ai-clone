"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import Dialog from "@/components/ui/Dialog";
import { Loader } from "@/components/ui";
import { getProviderPages, connectProvider } from "@/services/social";
import { ApiError } from "@/lib/api";
import type { ProviderPage } from "@/types/integration";

const SELECT_LABEL: Record<string, string> = {
  facebook: "Select Page:",
  youtube: "Select Channel:",
};

interface Props {
  open: boolean;
  tmpId: string;
  provider: string;
  onClose: () => void;
  onConnected: () => void;
}

function PageTile({
  page,
  selected,
  onSelect,
}: {
  page: ProviderPage;
  selected: boolean;
  onSelect: () => void;
}) {
  const imageUrl = page.picture?.data?.url;
  const hasImage = Boolean(imageUrl && !imageUrl.includes("no-picture"));
  const initial = page.name.charAt(0).toUpperCase();

  return (
    <button
      onClick={onSelect}
      className="flex flex-col rounded-xl overflow-hidden cursor-pointer transition-all focus:outline-none"
      style={{
        border: selected ? "2px solid var(--color-primary)" : "2px solid transparent",
        background: "var(--color-surface-800)",
        boxShadow: selected ? "0 0 0 3px color-mix(in srgb,var(--color-primary) 13%,transparent)" : "none",
      }}
    >
      <div
        className="relative w-full"
        style={{ aspectRatio: "1 / 1", background: "var(--color-dark4)" }}
      >
        {hasImage ? (
          <Image
            src={imageUrl!}
            alt={page.name}
            fill
            sizes="200px"
            className="object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center font-bold"
            style={{ background: "color-mix(in srgb,var(--color-primary) 13%,transparent)", fontSize: 36, color: "var(--color-primary-soft)" }}
          >
            {initial}
          </div>
        )}
      </div>
      <div className="px-2 py-2.5 text-center">
        <p
          className="truncate"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 12,
            fontWeight: 600,
            color: "var(--color-off-white)",
          }}
          title={page.name}
        >
          {page.name}
        </p>
      </div>
    </button>
  );
}

export default function FacebookPageDialog({
  open,
  tmpId,
  provider,
  onClose,
  onConnected,
}: Props) {
  const [pages, setPages] = useState<ProviderPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !tmpId) return;
    setLoading(true);
    setSelectedId(null);
    setPages([]);
    getProviderPages(tmpId)
      .then(setPages)
      .catch((err: unknown) => {
        toast.error(
          err instanceof ApiError ? err.message : "Failed to load pages",
        );
      })
      .finally(() => setLoading(false));
  }, [open, tmpId]);

  async function handleSave() {
    if (!selectedId) return;
    setSaving(true);
    try {
      await connectProvider(tmpId, selectedId);
      toast.success("Page connected successfully!");
      onConnected();
      onClose();
    } catch (err: unknown) {
      toast.error(
        err instanceof ApiError ? err.message : "Failed to connect page",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Configure Channel"
      maxWidth={520}
    >
      <div className="flex flex-col gap-5">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            color: "var(--color-muted3)",
          }}
        >
          {SELECT_LABEL[provider] ?? "Select Account:"}
        </p>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl animate-pulse"
                style={{ background: "var(--color-dark4)", aspectRatio: "1 / 1" }}
              />
            ))}
          </div>
        ) : pages.length === 0 ? (
          <p
            className="text-center py-8"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "var(--color-muted3)",
            }}
          >
            No pages found for this account.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-80 overflow-y-auto pr-0.5">
            {pages.map((page) => (
              <PageTile
                key={page.id}
                page={page}
                selected={selectedId === page.id}
                onSelect={() => setSelectedId(page.id)}
              />
            ))}
          </div>
        )}

        <button
          onClick={handleSave}
          disabled={!selectedId || saving || loading}
          className="self-start px-6 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            fontFamily: "var(--font-sans)",
            background: "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
            color: "var(--color-on-primary)",
          }}
        >
          {saving ? (
            <span className="flex items-center gap-2">
              <Loader />
              Saving…
            </span>
          ) : (
            "Save"
          )}
        </button>
      </div>
    </Dialog>
  );
}
