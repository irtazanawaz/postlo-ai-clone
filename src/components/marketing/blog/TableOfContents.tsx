"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/toc";

export default function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (!items.length) return;

    const OFFSET = 110;

    const onScroll = () => {
      const scrollY = window.scrollY + OFFSET;
      let current = items[0].id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) current = id;
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (!items.length) return null;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <nav aria-label="Table of contents" className="select-none">
      {/* Heading */}
      <p
        className="text-sm font-bold mb-4"
        style={{ color: "var(--color-off-white)" }}
      >
        Table Of Contents
      </p>

      <ul className="space-y-0.5">
        {items.map((item) => {
          const isActive = activeId === item.id;
          const isH3 = item.level === 3;

          return (
            <li key={item.id}>
              <button
                onClick={() => scrollTo(item.id)}
                className="w-full text-left leading-snug py-1.5 transition-all duration-200"
                style={{
                  paddingLeft: isH3 ? "0.75rem" : "0",
                  fontSize: isActive ? "13.5px" : "12.5px",
                  color: isActive
                    ? "var(--color-secondary)"
                    : "var(--color-muted)",
                  fontWeight: isActive ? 600 : 400,
                  borderLeft: isH3
                    ? `2px solid ${isActive ? "var(--color-secondary)" : "var(--color-border)"}`
                    : "none",
                }}
              >
                {item.text}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
