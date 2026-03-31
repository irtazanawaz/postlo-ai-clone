"use client";

import { useAuth } from "@clerk/nextjs";

export default function HowItWorksHero() {
  const { isSignedIn } = useAuth();
  const ctaHref = isSignedIn ? "/overview" : "/sign-in";
  return (
    <>
      <style>{`
        @keyframes fadeUp  { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse   { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.5; transform:scale(1.3); } }
        @keyframes floatOrb { 0%,100% { transform:translate(0,0) scale(1); } 50% { transform:translate(20px,-20px) scale(1.03); } }
        .hero-badge-anim  { animation: fadeUp 0.8s ease 0s    forwards; opacity:0; }
        .hero-h1-anim     { animation: fadeUp 0.8s ease 0.1s  forwards; opacity:0; }
        .hero-sub-anim    { animation: fadeUp 0.8s ease 0.2s  forwards; opacity:0; }
        .hero-btns-anim   { animation: fadeUp 0.8s ease 0.3s  forwards; opacity:0; }
        .orb-float        { animation: floatOrb 8s ease-in-out infinite; }
        .orb-float-delay  { animation: floatOrb 8s ease-in-out -4s infinite; }
        .pulse-dot        { animation: pulse 2s infinite; }
        .live-pulse       { animation: pulse 2s infinite; }
      `}</style>
      <section className="px-6 sm:px-16 pt-32 sm:pt-40 pb-16 sm:pb-24" style={{ textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", width: 650, height: 650,
          left: -120, top: -150,
          background: "#7b2fff", opacity: 0.12,
          filter: "blur(60px)", borderRadius: 325,
          zIndex: 1, pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", width: 500, height: 500,
          right: -80, bottom: -100,
          background: "#ff6b4a", opacity: 0.11,
          filter: "blur(60px)", borderRadius: 250,
          zIndex: 2, pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute",
          left: "55%", right: "26.77%",
          top: "40%", bottom: "30.83%",
          background: "#2fffdc", opacity: 0.05,
          filter: "blur(60px)", borderRadius: 175,
          zIndex: 3, pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-badge-anim" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(123,47,255,0.12)", border: "1px solid rgba(123,47,255,0.25)", padding: "6px 16px", borderRadius: 100, fontSize: 12, fontWeight: 500, color: "#B78FFF", letterSpacing: "0.5px", marginBottom: 28 }}>
            <span className="pulse-dot" style={{ width: 6, height: 6, background: "#7B2FFF", borderRadius: "50%", display: "inline-block" }} />
            Publishing + AI Studio — Now Available
          </div>
          <h1 className="hero-h1-anim text-[38px] sm:text-[56px] lg:text-[88px]" style={{ fontFamily: "var(--font-hero)", fontWeight: 500, lineHeight: 0.92, letterSpacing: 0, textTransform: "uppercase", color: "#f0eef8", marginBottom: 24 }}>
            How <span style={{ background: "linear-gradient(107.25deg, #FF6B4A 0%, #FFB347 40%, #7B2FFF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Postlo</span><br />Works
          </h1>
          <p className="hero-sub-anim" style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 16, lineHeight: "27px", color: "#9a98aa", maxWidth: 540, margin: "0 auto 48px" }}>
            From connecting your first account to reaching millions — here&apos;s exactly how Postlo turns one post into everywhere.
          </p>
          <div className="hero-btns-anim" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={ctaHref}
              style={{ background: "linear-gradient(135deg,#7B2FFF,#5B0FDF)", color: "white", padding: "16px 36px", borderRadius: 100, fontSize: 15, fontWeight: 600, textDecoration: "none", display: "inline-block", fontFamily: "var(--font-sans)", transition: "all 0.3s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 20px 60px rgba(123,47,255,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = ""; (e.currentTarget as HTMLAnchorElement).style.boxShadow = ""; }}>
              Start Free Today →
            </a>
            <a href="#steps"
              style={{ background: "transparent", color: "#F0EEF8", padding: "16px 36px", borderRadius: 100, fontSize: 15, fontWeight: 500, textDecoration: "none", border: "1px solid rgba(255,255,255,0.07)", display: "inline-block", fontFamily: "var(--font-sans)", transition: "all 0.3s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.2)"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
              See the steps
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
