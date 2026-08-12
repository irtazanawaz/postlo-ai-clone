interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function getPageRange(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const hasLeftEllipsis = current > 4;
  const hasRightEllipsis = current < total - 3;

  if (!hasLeftEllipsis) {
    return [1, 2, 3, 4, 5, "…", total];
  }
  if (!hasRightEllipsis) {
    return [1, "…", total - 4, total - 3, total - 2, total - 1, total];
  }
  return [1, "…", current - 1, current, current + 1, "…", total];
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageRange(currentPage, totalPages);

  return (
    <div className="flex items-center justify-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-3 sm:py-4 border-t border-white/5">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-1 px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-[12px] font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:bg-(--hover-subtle) shrink-0"
        style={{
          fontFamily: "var(--font-sans)",
          color: "var(--color-muted3)",
          border: "1px solid var(--color-input-border)",
        }}
      >
        <span>←</span>
        <span className="hidden sm:inline">Prev</span>
      </button>

      <div className="flex items-center gap-1">
        {pages.map((p, i) =>
          p === "…" ? (
            <span
              key={`ellipsis-${i}`}
              className="flex items-end justify-center pb-0.5"
              style={{
                width: 32,
                fontSize: 13,
                color: "var(--color-placeholder)",
                letterSpacing: "0.05em",
              }}
            >
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p as number)}
              className="flex items-center justify-center rounded-lg text-[12px] font-semibold transition-all hover:bg-(--hover-subtle)"
              style={{
                width: 32,
                height: 32,
                fontFamily: "var(--font-sans)",
                background: currentPage === p ? "var(--color-primary)" : "transparent",
                color: currentPage === p ? "var(--color-on-primary)" : "var(--color-muted3)",
                border:
                  currentPage === p
                    ? "1px solid var(--color-primary)"
                    : "1px solid transparent",
                boxShadow:
                  currentPage === p
                    ? "0 2px 12px color-mix(in srgb,var(--color-primary) 35%,transparent)"
                    : "none",
              }}
            >
              {p}
            </button>
          ),
        )}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-1 px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-[12px] font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:bg-(--hover-subtle) shrink-0"
        style={{
          fontFamily: "var(--font-sans)",
          color: "var(--color-muted3)",
          border: "1px solid var(--color-input-border)",
        }}
      >
        <span className="hidden sm:inline">Next</span>
        <span>→</span>
      </button>
    </div>
  );
}
