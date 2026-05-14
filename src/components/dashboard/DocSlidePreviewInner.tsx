"use client";

import { useState, useEffect, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { ChevronLeft, ChevronRight } from "lucide-react";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const PDF_RE = /\.pdf(\?|$)/i;
const DOC_RE = /\.(docx?)(\?|$)/i;

function getDocMeta(path: string) {
  if (PDF_RE.test(path)) return { emoji: "📄", label: "PDF" };
  if (DOC_RE.test(path)) return { emoji: "📝", label: "DOC" };
  return { emoji: "📊", label: "PPT" };
}

export default function DocSlidePreviewInner({ path }: { path: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);

  const filename = decodeURIComponent(
    path.split("/").pop()?.split("?")[0] ?? "Document",
  );
  const { emoji, label } = getDocMeta(path);
  const isPdf = PDF_RE.test(path);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const el = containerRef.current;
      if (!el) return;
      setContainerWidth(el.offsetWidth);
      const obs = new ResizeObserver(() => setContainerWidth(el.offsetWidth));
      obs.observe(el);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const prev = () => setPageNumber((p) => Math.max(1, p - 1));
  const next = () => setPageNumber((p) => Math.min(numPages, p + 1));
  const progressPct =
    numPages > 1 ? ((pageNumber - 1) / (numPages - 1)) * 100 : 0;

  return (
    <div className="w-full h-full flex flex-col" style={{ background: "#fff" }}>
      {/* Page area */}
      <div
        ref={containerRef}
        className="relative flex-1 overflow-hidden flex items-center justify-center"
      >
        {isPdf && containerWidth > 0 ? (
          <Document
            file={path}
            onLoadSuccess={({ numPages }) => {
              setNumPages(numPages);
              setPageNumber(1);
            }}
            loading={
              <span
                style={{
                  fontSize: 11,
                  color: "#aaa",
                  fontFamily: "var(--font-sans)",
                }}
              >
                Loading…
              </span>
            }
            error={
              <div className="flex flex-col items-center justify-center gap-2 py-8">
                <span className="text-4xl">{emoji}</span>
                <span
                  style={{
                    fontSize: 11,
                    color: "#aaa",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  Preview unavailable
                </span>
              </div>
            }
          >
            <Page
              pageNumber={pageNumber}
              width={containerWidth}
              renderTextLayer={false}
              renderAnnotationLayer={false}
            />
          </Document>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 py-8">
            <span className="text-5xl">{emoji}</span>
            <span
              style={{
                fontSize: 12,
                color: "#333",
                fontFamily: "var(--font-sans)",
                fontWeight: 600,
              }}
            >
              {filename}
            </span>
            <span
              style={{
                fontSize: 11,
                color: "#999",
                fontFamily: "var(--font-sans)",
              }}
            >
              {label}
            </span>
          </div>
        )}

        {/* Side nav arrows */}
        {isPdf && numPages > 1 && (
          <>
            <button
              onClick={prev}
              disabled={pageNumber <= 1}
              className="absolute left-2 top-1/2 -translate-y-1/2 size-9 rounded-full flex items-center justify-center z-10 transition-opacity hover:opacity-90 disabled:opacity-20"
              style={{
                background: "rgba(0,0,0,0.72)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
              }}
            >
              <ChevronLeft size={18} color="#fff" strokeWidth={2.5} />
            </button>
            <button
              onClick={next}
              disabled={pageNumber >= numPages}
              className="absolute right-2 top-1/2 -translate-y-1/2 size-9 rounded-full flex items-center justify-center z-10 transition-opacity hover:opacity-90 disabled:opacity-20"
              style={{
                background: "rgba(0,0,0,0.72)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
              }}
            >
              <ChevronRight size={18} color="#fff" strokeWidth={2.5} />
            </button>
          </>
        )}
      </div>

      {/* Bottom bar */}
      <div
        style={{ background: "#fff", borderTop: "1px solid rgba(0,0,0,0.07)" }}
      >
        {isPdf && numPages > 1 && (
          <div style={{ height: 3, background: "#e0ddd8" }}>
            <div
              style={{
                height: "100%",
                width: `${progressPct}%`,
                background: "#0A66C2",
                transition: "width 0.25s ease",
                borderRadius: "0 2px 2px 0",
              }}
            />
          </div>
        )}
        <div className="flex items-center justify-between px-3 py-2">
          <span
            className="text-[11px] font-medium"
            style={{ color: "#666", fontFamily: "var(--font-sans)" }}
          >
            Explore more <span style={{ fontSize: 13 }}>→</span>
          </span>
          {isPdf && numPages > 0 && (
            <span
              className="text-[11px] font-semibold"
              style={{ color: "#444", fontFamily: "var(--font-sans)" }}
            >
              {pageNumber} / {numPages}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
