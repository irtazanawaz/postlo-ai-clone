"use client";

import { PRICING_ADDONS } from "@/lib/landing-constants";
import Reveal from "@/components/landing/Reveal";

export default function PricingAddons() {
  return (
    <section style={{ padding: "80px 60px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 14 }}>Add-ons</p>
            <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,60px)", lineHeight: "63px", textTransform: "uppercase", letterSpacing: 0, color: "#f0eef8", marginBottom: 18 }}>Power up your plan</h2>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 16, lineHeight: "27px", color: "#9a98aa", maxWidth: 440, margin: "0 auto" }}>Extend any plan with optional add-ons. Only pay for what you need.</p>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {PRICING_ADDONS.map(({ icon, name, price, desc }, index) => (
            <Reveal key={name} delay={Math.min(index * 100, 200)}>
              <div style={{ background: "#1C1C28", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: 28, transition: "all 0.3s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(123,47,255,0.25)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLDivElement).style.transform = ""; }}>
                <div style={{ fontSize: 28, marginBottom: 14 }}>{icon}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 15, color: "#f0eef8", marginBottom: 6 }}>{name}</div>
                <div style={{ color: "#FF6B4A", fontFamily: "var(--font-hero)", fontWeight: 800, fontSize: 15, marginBottom: 10 }}>{price}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#6b6880" }}>{desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
