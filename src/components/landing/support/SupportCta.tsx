"use client";

import Reveal from "@/components/landing/Reveal";

export default function SupportCta() {
  function scrollToForm() {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section style={{ textAlign: "center", padding: "120px 60px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 700, height: 700, background: "#7B2FFF", borderRadius: "50%", filter: "blur(100px)", opacity: 0.08, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
      <Reveal>
        <div style={{ position: "relative", zIndex: 1, maxWidth: 660, margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 14 }}>Still need help?</p>
          <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,60px)", lineHeight: "63px", textTransform: "uppercase", letterSpacing: 0, color: "#f0eef8", marginBottom: 22 }}>We respond to every message.</h2>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 16, lineHeight: "27px", color: "#9a98aa", marginBottom: 44 }}>Our support team is real humans who care about making your experience great. No bots, no scripts.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a onClick={scrollToForm} href="#contact-form" style={{ background: "linear-gradient(135deg,#7B2FFF,#5B0FDF)", color: "white", padding: "16px 36px", borderRadius: 100, fontSize: 15, fontWeight: 600, textDecoration: "none", display: "inline-block", fontFamily: "var(--font-sans)", cursor: "pointer" }}>Send a Message →</a>
            <a href="#pricing" style={{ background: "transparent", color: "#F0EEF8", padding: "16px 36px", borderRadius: 100, fontSize: 15, fontWeight: 500, textDecoration: "none", border: "1px solid rgba(255,255,255,0.07)", display: "inline-block", fontFamily: "var(--font-sans)" }}>View Pricing</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
