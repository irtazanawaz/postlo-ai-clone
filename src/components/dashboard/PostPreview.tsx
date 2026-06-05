"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import type { MediaItem } from "@/types/media";
import type { PreviewEntry } from "@/lib/hooks/usePostPreview";
import type { LayoutProps } from "./post-preview/shared";
import PlatformLayout from "./post-preview/PlatformLayout";
import GenericLayout from "./post-preview/GenericLayout";

export interface PostPreviewProps {
  caption: string;
  uploadedMedia?: MediaItem[];
  previewAccounts?: PreviewEntry[];
}

export default function PostPreview({
  caption,
  uploadedMedia = [],
  previewAccounts = [],
}: PostPreviewProps) {
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [dropdownOpen]);

  useEffect(() => {
    if (selectedAccountId && !previewAccounts.find((a) => a.accountId === selectedAccountId)) {
      setSelectedAccountId(null);
    }
  }, [previewAccounts, selectedAccountId]);

  const activeEntry =
    previewAccounts.find((a) => a.accountId === selectedAccountId) ??
    previewAccounts[0] ??
    null;

  const layoutProps: LayoutProps = {
    caption,
    uploadedMedia,
    username: activeEntry?.username ?? "username",
    avatarUrl: activeEntry?.avatarUrl ?? null,
    accentColor: activeEntry?.color ?? "var(--color-primary)",
    expandable: true,
  };

  return (
    <div className="rounded-2xl border border-border" style={{ background: "var(--color-surface-800)" }}>
      <div
        className="px-4 py-3.5 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--color-border)" }}
      >
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "var(--color-off-white)" }}>
          Post Preview
        </span>

        {activeEntry && (
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              className="flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-white/5 transition-colors"
              style={{ border: "1px solid var(--color-input-border)" }}
            >
              <activeEntry.Icon size={12} style={{ color: activeEntry.color, flexShrink: 0 }} />
              <span style={{
                fontFamily: "var(--font-sans)", fontSize: 10.5, color: "var(--color-off-white)",
                maxWidth: 80, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>
                {activeEntry.username}
              </span>
              <ChevronDown size={10} color="var(--color-muted3)" style={{ flexShrink: 0 }} />
            </button>

            {dropdownOpen && (
              <div
                className="absolute right-0 top-full mt-1.5 rounded-xl overflow-hidden z-30"
                style={{
                  background: "var(--color-dark3)",
                  border: "1px solid var(--color-border2)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                  minWidth: 160,
                }}
              >
                {previewAccounts.map((entry) => {
                  const isActive = entry.accountId === activeEntry?.accountId;
                  return (
                    <button
                      key={entry.accountId}
                      type="button"
                      onClick={() => { setSelectedAccountId(entry.accountId); setDropdownOpen(false); }}
                      className="w-full flex items-center gap-2 px-3 py-2 transition-colors hover:bg-white/5 text-left"
                      style={{ background: isActive ? "color-mix(in srgb,var(--color-primary) 12%,transparent)" : "transparent" }}
                    >
                      <div
                        className="flex items-center justify-center rounded-md shrink-0"
                        style={{ width: 22, height: 22, background: `${entry.color}1A`, border: `1px solid ${entry.color}33` }}
                      >
                        <entry.Icon size={11} style={{ color: entry.color }} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p style={{
                          fontFamily: "var(--font-sans)", fontSize: 11, color: "var(--color-off-white)",
                          fontWeight: isActive ? 600 : 400,
                          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                        }}>
                          {entry.username}
                        </p>
                        <p style={{ fontFamily: "var(--font-sans)", fontSize: 9.5, color: "var(--color-muted3)" }}>
                          {entry.label}
                        </p>
                      </div>
                      {isActive && (
                        <div className="size-1.5 rounded-full shrink-0" style={{ background: "var(--color-primary)" }} />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="p-4">
        {activeEntry ? (
          <PlatformLayout platformId={activeEntry.platformId} {...layoutProps} />
        ) : (
          <GenericLayout {...layoutProps} />
        )}
      </div>
    </div>
  );
}
