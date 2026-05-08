interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  maxVisible?: number;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  maxVisible = 5,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 3) {
      return Array.from({ length: maxVisible }, (_, i) => i + 1);
    }
    if (currentPage >= totalPages - 2) {
      return Array.from({ length: maxVisible }, (_, i) => totalPages - maxVisible + i + 1);
    }
    return Array.from({ length: maxVisible }, (_, i) => currentPage - 2 + i);
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="px-6 py-4 flex items-center justify-center gap-2 border-t border-white/5">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:bg-white/5"
          style={{
            fontFamily: "var(--font-sans)",
            background: "#252538",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#F0EEF8",
          }}
        >
          ← Prev
        </button>

        <div className="flex items-center gap-1">
          {pageNumbers.map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className="size-8 rounded-md text-[11px] font-semibold cursor-pointer transition-all hover:bg-white/5"
              style={{
                fontFamily: "var(--font-sans)",
                background: currentPage === pageNum ? "#7B2FFF" : "transparent",
                color: currentPage === pageNum ? "#fff" : "#8A88A0",
                border: currentPage === pageNum ? "1px solid #7B2FFF" : "1px solid transparent",
              }}
            >
              {pageNum}
            </button>
          ))}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 rounded-lg text-[12px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:bg-white/5"
          style={{
            fontFamily: "var(--font-sans)",
            background: "#252538",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#F0EEF8",
          }}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
