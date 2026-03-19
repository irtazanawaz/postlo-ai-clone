"use client";

import { useState } from "react";
import Reveal from "@/components/landing/Reveal";
import { HOW_IT_WORKS_TIMELINE_STEPS } from "@/lib/landing-constants";

const tagStyle = (type: string): React.CSSProperties => {
  if (type === "coral") return { background: "rgba(255,107,74,0.1)",  border: "1px solid rgba(255,107,74,0.2)",  color: "#FFAA90" };
  if (type === "green") return { background: "rgba(34,212,107,0.1)",  border: "1px solid rgba(34,212,107,0.2)",  color: "#7AFFB8" };
  return                       { background: "rgba(123,47,255,0.1)", border: "1px solid rgba(123,47,255,0.2)", color: "#B78FFF" };
};

export default function HowItWorksTimeline() {
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  return (
    <section id="steps" style={{ padding: "100px 60px", background: "#12121A" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 70 }}>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 14 }}>The Process</p>
            <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,60px)", lineHeight: "63px", textTransform: "uppercase", letterSpacing: 0, color: "#f0eef8", marginBottom: 18 }}>Three steps, infinite reach</h2>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 16, lineHeight: "27px", color: "#9a98aa", maxWidth: 440, margin: "0 auto" }}>No complicated setup. No learning curve. Get from zero to posting on 7 platforms in under 5 minutes.</p>
          </div>
        </Reveal>

        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
          <div style={{ position: "absolute", left: 39, top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom,#7B2FFF,#FF6B4A,transparent)", opacity: 0.3 }} />
          {HOW_IT_WORKS_TIMELINE_STEPS.map(({ icon, num, title, desc, tags }, i) => (
            <Reveal key={num} delay={i * 100}>
              <div
                onMouseEnter={() => setHoveredStep(num)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{ display: "flex", gap: 32, marginBottom: 64, position: "relative" }}>
                <div style={{ width: 80, minWidth: 80 }}>
                  <div style={{ width: 80, height: 80, borderRadius: "50%", border: `1px solid ${hoveredStep === num ? "#7B2FFF" : "rgba(255,255,255,0.12)"}`, background: hoveredStep === num ? "#7B2FFF" : "#1C1C28", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, transition: "all 0.3s", zIndex: 1, position: "relative", transform: hoveredStep === num ? "scale(1.05)" : "scale(1)" }}>
                    {icon}
                  </div>
                </div>
                <div style={{ paddingTop: 16 }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: "#7B2FFF", marginBottom: 8 }}>{num}</div>
                  <div style={{ fontFamily: "var(--font-hero)", fontWeight: 500, textTransform: "uppercase", letterSpacing: 0, fontSize: 28, marginBottom: 12 }}>{title}</div>
                  <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 16, lineHeight: "27px", color: "#9a98aa", marginBottom: 20, maxWidth: 580 }}>{desc}</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {tags.map(({ label, type }) => (
                      <span key={label} style={{ ...tagStyle(type), padding: "4px 12px", borderRadius: 100, fontSize: 11, fontWeight: 500 }}>{label}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
