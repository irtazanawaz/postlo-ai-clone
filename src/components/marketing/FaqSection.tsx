"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "@/components/marketing/Reveal";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  label: string;
  heading: React.ReactNode;
  items: FaqItem[];
  bgDark?: boolean;
}

export default function FaqSection({
  label,
  heading,
  items,
  bgDark,
}: FaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      className={`px-6 sm:px-16 py-16 sm:py-24${bgDark ? " bg-dark2" : ""}`}
    >
      <div className="max-w-200 mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-3.5">
              {label}
            </p>
            <h2
              className="text-[24px] md:text-[36px] lg:text-[52px] leading-tight lg:leading-15.75"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: 0,
                color: "var(--color-off-white)",
              }}
            >
              {heading}
            </h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="flex flex-col gap-0.5 rounded-[20px] overflow-hidden">
            {items.map(({ question, answer }, i) => {
              const isOpen = open === i;
              const isFirst = i === 0;
              const isLast = i === items.length - 1;
              return (
                <div
                  key={i}
                  style={{
                    background: isOpen ? "var(--color-dark4)" : "var(--color-dark3)",
                    border: "1px solid var(--color-border)",
                    overflow: "hidden",
                    borderRadius: isFirst
                      ? "16px 16px 0 0"
                      : isLast
                        ? "0 0 16px 16px"
                        : 0,
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (!isOpen)
                      (e.currentTarget as HTMLDivElement).style.background =
                        "var(--color-dark4)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isOpen)
                      (e.currentTarget as HTMLDivElement).style.background =
                        "var(--color-dark3)";
                  }}
                >
                  <div
                    onClick={() => setOpen(isOpen ? null : i)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "22px 28px",
                      cursor: "pointer",
                      userSelect: "none",
                      gap: 20,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-hero)",
                        fontWeight: 500,
                        letterSpacing: 0,
                        fontSize: 15,
                      }}
                    >
                      {question}
                    </span>
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        background: isOpen ? "var(--color-primary)" : "var(--color-dark4)",
                        border: `1px solid ${isOpen ? "var(--color-primary)" : "var(--color-border)"}`,
                        borderRadius: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "all 0.3s",
                        transform: isOpen ? "rotate(45deg)" : "none",
                      }}
                    >
                      <Plus size={14} color={isOpen ? "var(--color-on-primary)" : "var(--color-primary)"} strokeWidth={2.5} />
                    </div>
                  </div>
                  <div
                    style={{
                      maxHeight: isOpen ? 300 : 0,
                      overflow: "hidden",
                      transition: "max-height 0.4s ease",
                      padding: "0 28px",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 400,
                        fontSize: 13,
                        lineHeight: "21px",
                        color: "var(--color-muted2)",
                        paddingBottom: 22,
                      }}
                    >
                      {answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
