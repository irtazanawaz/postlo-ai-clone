"use client";

import toast from "react-hot-toast";
import Reveal from "@/components/landing/Reveal";
import { SUPPORT_CHANNELS, timeBadge } from "@/lib/landing-constants";

export default function SupportChannels() {
  function handleChannel(ch: typeof SUPPORT_CHANNELS[0]) {
    if (ch.scrollToForm) { document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" }); return; }
    if (ch.name === "Email Us")          toast("Opening email client… support@postlo.ai");
    if (ch.name === "Discord Community") toast("Opening Discord… Join our creator community");
    if (ch.name === "Help Center")       toast("Opening help center…");
  }

  return (
    <section style={{ padding: "80px 60px", background: "#12121A" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 48, maxWidth: 1100, margin: "0 auto 48px" }}>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 14 }}>Get Help</p>
          <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,60px)", lineHeight: "63px", textTransform: "uppercase", letterSpacing: 0, color: "#f0eef8" }}>Choose how to reach us</h2>
        </div>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, maxWidth: 1100, margin: "0 auto" }}>
        {SUPPORT_CHANNELS.map((ch, i) => {
          const badge = timeBadge(ch.metaType);
          return (
            <Reveal key={ch.name} delay={Math.min(i * 100, 200)}>
              <div
                onClick={() => handleChannel(ch)}
                style={{ background: ch.primary ? "linear-gradient(160deg,rgba(123,47,255,0.1),rgba(255,107,74,0.05))" : "#1C1C28", border: ch.primary ? "1px solid rgba(123,47,255,0.3)" : "1px solid rgba(255,255,255,0.07)", borderRadius: 22, padding: "36px 28px", textAlign: "center", cursor: "pointer", transition: "all 0.3s", position: "relative", overflow: "hidden" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(123,47,255,0.25)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; (e.currentTarget as HTMLDivElement).style.borderColor = ch.primary ? "rgba(123,47,255,0.3)" : "rgba(255,255,255,0.07)"; }}>
                {ch.primary && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,#7B2FFF,#FF6B4A)" }} />}
                <span style={{ fontSize: 36, marginBottom: 16, display: "block" }}>{ch.icon}</span>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 15, color: "#f0eef8", marginBottom: 8 }}>{ch.name}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#6b6880", marginBottom: 20, minHeight: 63 }}>{ch.desc}</div>
                <span style={{ fontSize: 11, fontWeight: 600, padding: "4px 12px", borderRadius: 100, background: badge.bg, border: `1px solid ${badge.border}`, color: badge.color }}>{ch.meta}</span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
