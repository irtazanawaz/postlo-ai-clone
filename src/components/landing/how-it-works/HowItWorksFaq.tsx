"use client";

import { useState } from "react";
import Reveal from "@/components/landing/Reveal";
import { HOW_IT_WORKS_FAQS } from "@/lib/landing-constants";

export default function HowItWorksFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section style={{ padding: "100px 60px", background: "#12121A" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 14 }}>FAQ</p>
            <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,60px)", lineHeight: "63px", textTransform: "uppercase", letterSpacing: 0, color: "#f0eef8" }}>Questions answered</h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2, borderRadius: 20, overflow: "hidden" }}>
            {HOW_IT_WORKS_FAQS.map(({ q, a }, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} style={{ background: isOpen ? "#232330" : "#1C1C28", border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden", borderRadius: i === 0 ? "16px 16px 0 0" : i === HOW_IT_WORKS_FAQS.length - 1 ? "0 0 16px 16px" : 0, transition: "background 0.2s" }}
                  onMouseEnter={e => { if (!isOpen) (e.currentTarget as HTMLDivElement).style.background = "#232330"; }}
                  onMouseLeave={e => { if (!isOpen) (e.currentTarget as HTMLDivElement).style.background = "#1C1C28"; }}>
                  <div onClick={() => setOpenFaq(isOpen ? null : i)}
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 28px", cursor: "pointer", userSelect: "none", gap: 20 }}>
                    <span style={{ fontFamily: "var(--font-hero)", fontWeight: 500, letterSpacing: 0, fontSize: 16 }}>{q}</span>
                    <div style={{ width: 28, height: 28, background: isOpen ? "#7B2FFF" : "#232330", border: `1px solid ${isOpen ? "#7B2FFF" : "rgba(255,255,255,0.07)"}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: isOpen ? "white" : "#9A98AA", flexShrink: 0, transition: "all 0.3s", transform: isOpen ? "rotate(45deg)" : "none" }}>+</div>
                  </div>
                  <div style={{ maxHeight: isOpen ? 200 : 0, overflow: "hidden", transition: "max-height 0.4s ease", padding: "0 28px" }}>
                    <p style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#6b6880", paddingBottom: 22 }}>{a}</p>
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
