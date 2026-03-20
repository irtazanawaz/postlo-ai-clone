"use client";

import { useState } from "react";
import Reveal from "@/components/landing/Reveal";
import { SUPPORT_FAQS } from "@/lib/landing-constants";

export default function SupportFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="px-6 sm:px-16 py-16 sm:py-20 bg-dark2">
      <div className="max-w-200 mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-3.5">Common Questions</p>
            <h2 className="text-[28px] md:text-[40px] lg:text-[60px] leading-tight lg:leading-15.75" style={{ fontFamily: "var(--font-hero)", fontWeight: 500, textTransform: "uppercase", letterSpacing: 0, color: "#f0eef8" }}>Quick answers</h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="flex flex-col gap-0.5 rounded-[20px] overflow-hidden">
            {SUPPORT_FAQS.map(({ q, a }, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} style={{ background: isOpen ? "#232330" : "#1C1C28", border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden", borderRadius: i === 0 ? "16px 16px 0 0" : i === SUPPORT_FAQS.length - 1 ? "0 0 16px 16px" : 0, transition: "background 0.2s" }}>
                  <div onClick={() => setOpenFaq(isOpen ? null : i)}
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 26px", cursor: "pointer", userSelect: "none", gap: 20 }}>
                    <span style={{ fontFamily: "var(--font-hero)", fontWeight: 500, letterSpacing: 0, fontSize: 15 }}>{q}</span>
                    <div style={{ width: 28, height: 28, background: isOpen ? "#7B2FFF" : "#232330", border: `1px solid ${isOpen ? "#7B2FFF" : "rgba(255,255,255,0.07)"}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: isOpen ? "white" : "#9A98AA", flexShrink: 0, transition: "all 0.3s", transform: isOpen ? "rotate(45deg)" : "none" }}>+</div>
                  </div>
                  <div style={{ maxHeight: isOpen ? 200 : 0, overflow: "hidden", transition: "max-height 0.4s ease", padding: "0 26px" }}>
                    <p style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#6b6880", paddingBottom: 20 }}>{a}</p>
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
