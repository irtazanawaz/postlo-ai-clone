export const DOC_RE = /\.(pdf|docx?|pptx?)(\?|$)/i;

function getDocMeta(path: string): { emoji: string; label: string } {
  const lower = path.toLowerCase();
  if (/\.pdf(\?|$)/i.test(lower)) return { emoji: "📄", label: "PDF Document" };
  if (/\.pptx?(\?|$)/i.test(lower)) return { emoji: "📊", label: "PowerPoint" };
  return { emoji: "📝", label: "Word Document" };
}

export default function DocPreview({ path }: { path: string }) {
  const filename = decodeURIComponent(
    path.split("/").pop()?.split("?")[0] ?? "Document",
  );
  const { emoji, label } = getDocMeta(path);
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-3"
      style={{ background: "var(--color-dark3)" }}
    >
      <span className="text-5xl">{emoji}</span>
      <div className="text-center px-4">
        <p
          className="text-[12px] font-semibold capitalize truncate max-w-[180px]"
          style={{ color: "var(--color-off-white)", fontFamily: "var(--font-sans)" }}
        >
          {filename}
        </p>
        <p
          className="text-[10px] mt-1"
          style={{ color: "var(--color-muted3)", fontFamily: "var(--font-sans)" }}
        >
          {label}
        </p>
      </div>
    </div>
  );
}
