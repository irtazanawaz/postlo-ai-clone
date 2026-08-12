"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Dialog from "@/components/ui/Dialog";
import { getPinterestBoards } from "@/lib/api";
import { getErrorMessage } from "@/lib/utils";
import type { PinterestBoard } from "@/lib/api";

interface Props {
  open: boolean;
  integrationId: string;
  onConfirm: (board: PinterestBoard) => void;
  onCancel: () => void;
  isSaving?: boolean;
}

function BoardTile({
  board,
  selected,
  onSelect,
}: {
  board: PinterestBoard;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all focus:outline-none"
      style={{
        background: selected ? "color-mix(in srgb,var(--color-primary) 15%,transparent)" : "var(--color-dark4)",
        border: selected ? "1.5px solid var(--color-primary)" : "1.5px solid transparent",
        boxShadow: selected ? "0 0 0 3px color-mix(in srgb,var(--color-primary) 12%,transparent)" : "none",
      }}
    >
      <div
        className="size-8 rounded-lg flex items-center justify-center shrink-0 font-bold text-[13px]"
        style={{
          background: selected ? "color-mix(in srgb,var(--color-primary) 20%,transparent)" : "var(--color-surface-800)",
          color: selected ? "var(--color-primary-soft)" : "var(--color-muted)",
        }}
      >
        {board.name.charAt(0).toUpperCase()}
      </div>
      <span
        className="flex-1 text-left truncate"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 13,
          fontWeight: 500,
          color: selected ? "var(--color-off-white)" : "var(--color-muted2)",
        }}
      >
        {board.name}
      </span>
      {selected && (
        <span
          className="shrink-0 size-4 rounded-full flex items-center justify-center"
          style={{ background: "var(--color-primary)" }}
        >
          <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
            <path
              d="M1 3L3 5L7 1"
              stroke="var(--color-on-primary)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </button>
  );
}

export default function PinterestBoardDialog({
  open,
  integrationId,
  onConfirm,
  onCancel,
  isSaving = false,
}: Props) {
  const [boards, setBoards] = useState<PinterestBoard[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !integrationId) return;
    setLoading(true);
    setSelectedId(null);
    setBoards([]);
    getPinterestBoards(integrationId)
      .then(setBoards)
      .catch((err: unknown) =>
        toast.error(getErrorMessage(err, "Failed to load Pinterest boards.")),
      )
      .finally(() => setLoading(false));
  }, [open, integrationId]);

  const handleConfirm = () => {
    const board = boards.find((b) => b.id === selectedId);
    if (board) onConfirm(board);
  };

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      title="Select Pinterest Board"
      maxWidth={420}
    >
      <div className="flex flex-col gap-4">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            color: "var(--color-muted3)",
          }}
        >
          Choose the board this post will be published to.
        </p>

        {loading ? (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-12 rounded-xl animate-pulse"
                style={{ background: "var(--color-dark4)" }}
              />
            ))}
          </div>
        ) : boards.length === 0 ? (
          <p
            className="text-center py-8"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "var(--color-muted3)",
            }}
          >
            No boards found for this account.
          </p>
        ) : (
          <div className="flex flex-col gap-1.5 max-h-72 overflow-y-auto">
            {boards.map((board) => (
              <BoardTile
                key={board.id}
                board={board}
                selected={selectedId === board.id}
                onSelect={() => setSelectedId(board.id)}
              />
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={handleConfirm}
            disabled={!selectedId || loading || isSaving}
            className="flex-1 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              fontFamily: "var(--font-sans)",
              background: "linear-gradient(106.53deg,var(--color-primary) 0%,var(--color-primary-dark) 100%)",
              color: "var(--color-on-primary)",
            }}
          >
            {isSaving ? "Saving…" : "Confirm Board"}
          </button>
          <button
            onClick={onCancel}
            className="px-5 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:bg-(--hover-subtle)"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--color-muted3)",
              border: "1px solid var(--color-input-border)",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </Dialog>
  );
}
