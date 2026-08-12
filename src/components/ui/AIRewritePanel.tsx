"use client";

import Dialog from "@/components/ui/Dialog";

interface AIRewriteButtonProps {
  isRewriting: boolean;
  onClick: () => void;
}

export const AIRewriteButton = ({ isRewriting, onClick }: AIRewriteButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={isRewriting}
      className="accent-ghost-btn flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-opacity hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
      style={{
        fontFamily: "var(--font-sans)",
        color: "var(--color-primary-soft)",
        background: "color-mix(in srgb,var(--color-primary) 12%,transparent)",
        border: "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
      }}
    >
      {isRewriting ? (
        <>
          <span className="size-3 border border-primary-soft border-t-transparent rounded-full animate-spin inline-block" />
          Rewriting…
        </>
      ) : (
        <>✨ AI Rewrite</>
      )}
    </button>
  );
};

interface AIRewritePanelProps {
  open: boolean;
  suggestion: string | null;
  onUse: (text: string) => void;
  onDiscard: () => void;
}

export const AIRewritePanel = ({ open, suggestion, onUse, onDiscard }: AIRewritePanelProps) => {
  return (
    <Dialog open={open} onClose={onDiscard} title="✨ AI Rewrite Suggestion" maxWidth={520}>
      <div className="flex flex-col gap-5">
        <div
          className="rounded-lg p-4"
          style={{
            background: "color-mix(in srgb,var(--color-primary) 6%,transparent)",
            border: "1px solid color-mix(in srgb,var(--color-primary) 20%,transparent)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 14,
              color: "var(--color-off-white)",
              lineHeight: 1.75,
              whiteSpace: "pre-line",
            }}
          >
            {suggestion}
          </p>
        </div>
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={onDiscard}
            className="px-4 py-2 rounded-lg text-[13px] font-medium cursor-pointer transition-opacity hover:opacity-80"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--color-muted3)",
              border: "1px solid var(--color-border)",
            }}
          >
            Discard
          </button>
          <button
            onClick={() => suggestion && onUse(suggestion)}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold cursor-pointer transition-opacity hover:opacity-80 text-on-primary"
            style={{
              fontFamily: "var(--font-sans)",
              background: "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))",
            }}
          >
            Use this
          </button>
        </div>
      </div>
    </Dialog>
  );
};
