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
        background: selected ? "rgba(123,47,255,0.15)" : "#252538",
        border: selected ? "1.5px solid #7B2FFF" : "1.5px solid transparent",
        boxShadow: selected ? "0 0 0 3px rgba(123,47,255,0.12)" : "none",
      }}
    >
      <div
        className="size-8 rounded-lg flex items-center justify-center shrink-0 font-bold text-[13px]"
        style={{
          background: selected ? "#7B2FFF33" : "#1E1E2E",
          color: selected ? "#B78FFF" : "#6B6880",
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
          color: selected ? "#F0EEF8" : "#9A98AA",
        }}
      >
        {board.name}
      </span>
      {selected && (
        <span
          className="shrink-0 size-4 rounded-full flex items-center justify-center"
          style={{ background: "#7B2FFF" }}
        >
          <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
            <path
              d="M1 3L3 5L7 1"
              stroke="white"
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
            color: "#8A88A0",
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
                style={{ background: "#252538" }}
              />
            ))}
          </div>
        ) : boards.length === 0 ? (
          <p
            className="text-center py-8"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "#8A88A0",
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
              background: "linear-gradient(106.53deg,#7B2FFF 0%,#5B0FDF 100%)",
              color: "#fff",
            }}
          >
            {isSaving ? "Saving…" : "Confirm Board"}
          </button>
          <button
            onClick={onCancel}
            className="px-5 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all hover:bg-white/5"
            style={{
              fontFamily: "var(--font-sans)",
              color: "#8A88A0",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </Dialog>
  );
}
