"use client";

import { useState } from "react";
import Reveal from "@/components/marketing/Reveal";
import { SUPPORT_CHANNELS, timeBadge } from "@/lib/landing-constants";

export default function SupportChannels() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  function handleChannel(ch: (typeof SUPPORT_CHANNELS)[0]) {
    if (ch.scrollToForm) {
      document
        .getElementById("contact-form")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section className="px-6 sm:px-16 py-16 sm:py-20 bg-dark2">
      <Reveal>
        <div className="text-center max-w-275 mx-auto mb-12">
          <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-3.5">
            Get Help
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
            Choose how to reach us
          </h2>
        </div>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-275 mx-auto">
        {SUPPORT_CHANNELS.map((ch, i) => {
          const badge = timeBadge(ch.metaType);
          const isHovered = hoveredIndex === i;
          return (
            <Reveal key={ch.name} delay={Math.min(i * 100, 200)}>
              <div
                onClick={() => handleChannel(ch)}
                onMouseEnter={(e) => {
                  setHoveredIndex(i);
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "color-mix(in srgb,var(--color-primary) 25%,transparent)";
                }}
                onMouseLeave={(e) => {
                  setHoveredIndex(null);
                  (e.currentTarget as HTMLDivElement).style.transform = "";
                  (e.currentTarget as HTMLDivElement).style.borderColor = ch.primary
                    ? "color-mix(in srgb,var(--color-primary) 30%,transparent)"
                    : "var(--color-border)";
                }}
                style={{
                  background: ch.primary
                    ? "linear-gradient(160deg,color-mix(in srgb,var(--color-primary) 10%,transparent),rgba(255,107,74,0.05))"
                    : "var(--color-dark3)",
                  border: ch.primary
                    ? `1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)`
                    : "1px solid var(--color-border)",
                  borderRadius: 22,
                  padding: "36px 28px",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {ch.primary && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 2,
                      background: "linear-gradient(90deg,var(--color-primary),#FF6B4A)",
                    }}
                  />
                )}
                <div
                  style={{
                    marginBottom: 16,
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <ch.icon
                    size={32}
                    style={{
                      color: isHovered
                        ? "var(--color-primary)"
                        : ch.primary
                          ? "var(--color-primary)"
                          : "var(--color-muted2)",
                      transition: "color 0.3s",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 600,
                    fontSize: 15,
                    color: "var(--color-off-white)",
                    marginBottom: 8,
                  }}
                >
                  {ch.name}
                </div>
                <div
                  className="flex items-center"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 400,
                    fontSize: 13,
                    lineHeight: "21px",
                    color: "var(--color-muted2)",
                    marginBottom: 20,
                    minHeight: 63,
                  }}
                >
                  {ch.desc}
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "4px 12px",
                    borderRadius: 100,
                    background: badge.bg,
                    border: `1px solid ${badge.border}`,
                    color: badge.color,
                  }}
                >
                  {ch.meta}
                </span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
