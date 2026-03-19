"use client";

import { PRICING_TESTIMONIALS } from "@/lib/landing-constants";
import Reveal from "@/components/landing/Reveal";

export default function PricingTestimonials() {
  return (
    <section style={{ padding: "80px 60px", background: "#12121A" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 14 }}>What creators say</p>
            <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,60px)", lineHeight: "63px", textTransform: "uppercase", letterSpacing: 0, color: "#f0eef8" }}>Worth every penny</h2>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {PRICING_TESTIMONIALS.map(({ text, name, handle, avatarBg, avatarColor, initial }, index) => (
            <Reveal key={name} delay={Math.min(index * 100, 200)}>
              <div style={{ background: "#1C1C28", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: 30, transition: "all 0.3s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(123,47,255,0.2)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"; }}>
                <div style={{ color: "#FFB347", fontSize: 13, letterSpacing: 2, marginBottom: 14 }}>★★★★★</div>
                <p style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#6b6880", marginBottom: 20, fontStyle: "italic" }}>{text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: avatarBg, color: avatarColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, fontFamily: "var(--font-hero)", flexShrink: 0 }}>{initial}</div>
                  <div>
                    <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 15, color: "#f0eef8" }}>{name}</div>
                    <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#6b6880" }}>{handle}</div>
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
