"use client";

import { useState } from "react";
import Reveal from "@/components/marketing/Reveal";
import { HOW_IT_WORKS_TIMELINE_STEPS } from "@/lib/landing-constants";

const tagStyle = (type: string): React.CSSProperties => {
  if (type === "coral")
    return {
      background: "rgba(255,107,74,0.1)",
      border: "1px solid rgba(255,107,74,0.2)",
      color: "#FFAA90",
    };
  if (type === "green")
    return {
      background: "rgba(34,212,107,0.1)",
      border: "1px solid rgba(34,212,107,0.2)",
      color: "#7AFFB8",
    };
  return {
    background: "color-mix(in srgb,var(--color-primary) 10%,transparent)",
    border: "1px solid color-mix(in srgb,var(--color-primary) 20%,transparent)",
    color: "var(--color-primary-soft)",
  };
};

export default function HowItWorksTimeline() {
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  return (
    <section id="steps" className="px-6 sm:px-16 py-16 sm:py-24 bg-dark2">
      <div className="max-w-300 mx-auto">
        <Reveal>
          <div className="text-center mb-17.5">
            <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-3.5">
              The Process
            </p>
            <h2
              className="max-w-275 mx-auto text-[24px] md:text-[36px] lg:text-[52px] leading-tight lg:leading-15.75"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: 0,
                color: "var(--color-off-white)",
                marginBottom: 18,
              }}
            >
              From Content Idea to Multi-Platform Publishing in Five Steps
            </h2>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: 16,
                lineHeight: "27px",
                color: "var(--color-muted2)",
                maxWidth: 520,
                margin: "0 auto",
              }}
            >
              Connect your accounts, create content with AI, and publish across
              every platform from one streamlined workflow.
            </p>
          </div>
        </Reveal>

        <div className="max-w-225 mx-auto relative">
          <div
            style={{
              position: "absolute",
              left: 39,
              top: 0,
              bottom: 0,
              width: 1,
              background:
                "linear-gradient(to bottom,var(--color-primary),#FF6B4A,transparent)",
              opacity: 0.3,
            }}
          />
          {HOW_IT_WORKS_TIMELINE_STEPS.map(
            ({ icon: Icon, num, title, desc, tags }, i) => (
              <Reveal key={num} delay={i * 100}>
                <div
                  onMouseEnter={() => setHoveredStep(num)}
                  onMouseLeave={() => setHoveredStep(null)}
                  style={{
                    display: "flex",
                    gap: 32,
                    marginBottom: 64,
                    position: "relative",
                  }}
                >
                  <div style={{ width: 80, minWidth: 80 }}>
                    <div
                      style={{
                        width: 75,
                        height: 75,
                        borderRadius: "50%",
                        border: `1px solid ${hoveredStep === num ? "var(--color-primary)" : "var(--color-border2)"}`,
                        background: hoveredStep === num ? "var(--color-primary)" : "var(--color-dark3)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.3s",
                        zIndex: 1,
                        position: "relative",
                      }}
                    >
                      <Icon size={28} style={{ color: hoveredStep === num ? "var(--color-on-primary)" : "var(--color-primary-soft)" }} />
                    </div>
                  </div>
                  <div style={{ paddingTop: 16 }}>
                    <div
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 600,
                        fontSize: 11,
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        color: "var(--color-primary-soft)",
                        marginBottom: 8,
                      }}
                    >
                      {num}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-hero)",
                        fontWeight: 500,
                        textTransform: "uppercase",
                        letterSpacing: 0,
                        fontSize: 28,
                        marginBottom: 12,
                      }}
                    >
                      {title}
                    </div>
                    <p
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 300,
                        fontSize: 16,
                        lineHeight: "27px",
                        color: "var(--color-muted2)",
                        marginBottom: 20,
                        maxWidth: 580,
                      }}
                    >
                      {desc}
                    </p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {tags.map(({ label, type }) => (
                        <span
                          key={label}
                          style={{
                            ...tagStyle(type),
                            padding: "4px 12px",
                            borderRadius: 100,
                            fontSize: 11,
                            fontWeight: 500,
                          }}
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
