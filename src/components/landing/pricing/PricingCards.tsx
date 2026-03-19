"use client";

import { PRICING_PLANS } from "@/lib/landing-constants";
import Reveal from "@/components/landing/Reveal";

interface PricingCardsProps {
  yearly: boolean;
}

export default function PricingCards({ yearly }: PricingCardsProps) {
  const t = yearly ? "y" : "m";

  return (
    <section style={{ padding: "0 60px 80px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, alignItems: "start", marginBottom: 40 }}>

          <Reveal delay={0}><div style={{ background: "#1C1C28", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 28, padding: "40px 36px", position: "relative", transition: "all 0.3s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(123,47,255,0.25)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"; }}>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", color: "#9a98aa", marginBottom: 14 }}>Starter</p>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 4, marginBottom: 8, lineHeight: 1 }}>
              <span style={{ fontFamily: "var(--font-hero)", fontSize: 24, fontWeight: 800, marginTop: 10 }}>$</span>
              <span style={{ fontFamily: "var(--font-hero)", fontSize: 64, fontWeight: 800, letterSpacing: -3 }}>{PRICING_PLANS.starter[t]}</span>
              <span style={{ fontSize: 13, color: "#9A98AA", marginTop: "auto", paddingBottom: 6 }}>/mo</span>
            </div>
            <p style={{ fontSize: 12, color: "#9A98AA", marginBottom: 28 }}>Free forever</p>
            <div style={{ height: 1, background: "rgba(255,255,255,0.07)", marginBottom: 28 }} />
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#6b6880", marginBottom: 24 }}>Perfect for creators just getting started who want to test the waters without commitment.</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
              {[["✓", "3 platforms connected", true], ["✓", "10 posts per month", true], ["✓", "Image & text posts", true], ["✓", "Basic analytics", true], ["✓", "Post preview", true], ["—", "AI caption optimizer", false], ["—", "Video & reel support", false], ["—", "Smart scheduling", false], ["—", "Analytics export", false]].map(([tick, text, has], i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 14, color: "#9a98aa" }}>
                  <span style={{ color: has ? "#22D46B" : "#6B6880", flexShrink: 0, marginTop: 2 }}>{tick as string}</span>
                  {text as string}
                </li>
              ))}
            </ul>
            <button style={{ width: "100%", padding: 15, borderRadius: 14, fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, cursor: "pointer", background: "transparent", border: "1px solid rgba(255,255,255,0.12)", color: "#F0EEF8", transition: "all 0.3s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}>
              Get Started Free
            </button>
          </div></Reveal>

          <Reveal delay={100}><div style={{ background: "linear-gradient(160deg,rgba(123,47,255,0.14) 0%,rgba(255,107,74,0.07) 100%)", border: "1px solid rgba(123,47,255,0.4)", borderRadius: 28, padding: "40px 36px", position: "relative", transform: "scale(1.03)", transition: "all 0.3s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "scale(1.03) translateY(-4px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "scale(1.03)"; }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,#7B2FFF,#FF6B4A)", borderRadius: "28px 28px 0 0" }} />
            <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg,#7B2FFF,#FF6B4A)", color: "white", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", padding: "6px 20px", borderRadius: 100, whiteSpace: "nowrap" }}>Most Popular</div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", color: "#9a98aa", marginBottom: 14 }}>Creator</p>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 4, marginBottom: 8, lineHeight: 1 }}>
              <span style={{ fontFamily: "var(--font-hero)", fontSize: 24, fontWeight: 800, marginTop: 10 }}>$</span>
              <span style={{ fontFamily: "var(--font-hero)", fontSize: 64, fontWeight: 800, letterSpacing: -3 }}>{PRICING_PLANS.creator[t]}</span>
              <span style={{ fontSize: 13, color: "#9A98AA", marginTop: "auto", paddingBottom: 6 }}>/mo</span>
            </div>
            <p style={{ fontSize: 12, marginBottom: 28, color: yearly ? "#22D46B" : "#9A98AA" }}>
              {yearly ? "Billed $156/yr — save $72" : "Billed monthly"}
            </p>
            <div style={{ height: 1, background: "rgba(255,255,255,0.07)", marginBottom: 28 }} />
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#6b6880", marginBottom: 24 }}>For serious content creators who want to grow faster and stop wasting time reposting.</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
              {[["✓", "All 7 platforms connected"], ["✓", "Unlimited posts"], ["✓", "Image, video, reels, carousels"], ["✓", "Advanced analytics"], ["✓", "AI caption optimizer"], ["✓", "Smart scheduling"], ["✓", "Best time suggestions"], ["✓", "Analytics PDF export"], ["—", "Team members", false]].map(([tick, text, has = true], i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 14, color: "#9a98aa" }}>
                  <span style={{ color: has ? "#22D46B" : "#6B6880", flexShrink: 0, marginTop: 2 }}>{tick as string}</span>
                  {text as string}
                  {(text === "AI caption optimizer" || text === "Smart scheduling") && (
                    <span style={{ fontSize: 10, fontWeight: 700, background: "rgba(123,47,255,0.15)", color: "#B78FFF", padding: "2px 7px", borderRadius: 100, marginLeft: 4 }}>AI</span>
                  )}
                </li>
              ))}
            </ul>
            <button style={{ width: "100%", padding: 15, borderRadius: 14, fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, cursor: "pointer", background: "linear-gradient(135deg,#7B2FFF,#5B0FDF)", border: "none", color: "white", transition: "all 0.3s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 12px 40px rgba(123,47,255,0.45)"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = ""; (e.currentTarget as HTMLButtonElement).style.transform = ""; }}>
              Start 14-Day Free Trial →
            </button>
          </div></Reveal>

          <Reveal delay={200}><div style={{ background: "#1C1C28", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 28, padding: "40px 36px", position: "relative", transition: "all 0.3s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(123,47,255,0.25)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)"; }}>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", color: "#9a98aa", marginBottom: 14 }}>Agency</p>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 4, marginBottom: 8, lineHeight: 1 }}>
              <span style={{ fontFamily: "var(--font-hero)", fontSize: 24, fontWeight: 800, marginTop: 10 }}>$</span>
              <span style={{ fontFamily: "var(--font-hero)", fontSize: 64, fontWeight: 800, letterSpacing: -3 }}>{PRICING_PLANS.agency[t]}</span>
              <span style={{ fontSize: 13, color: "#9A98AA", marginTop: "auto", paddingBottom: 6 }}>/mo</span>
            </div>
            <p style={{ fontSize: 12, color: yearly ? "#22D46B" : "#9A98AA", marginBottom: 28 }}>
              {yearly ? "Billed $492/yr — save $216" : "Billed monthly"}
            </p>
            <div style={{ height: 1, background: "rgba(255,255,255,0.07)", marginBottom: 28 }} />
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#6b6880", marginBottom: 24 }}>For agencies and power users managing multiple brands and clients under one roof.</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
              {[["✓", "Everything in Creator"], ["✓", "5 team members"], ["✓", "10 brand accounts"], ["✓", "White-label PDF reports"], ["✓", "Client approval workflows"], ["✓", "Priority support (24hr)"], ["✓", "API access"], ["✓", "Custom integrations"], ["✓", "Dedicated account manager"]].map(([tick, text], i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 14, color: "#9a98aa" }}>
                  <span style={{ color: "#22D46B", flexShrink: 0, marginTop: 2 }}>{tick as string}</span>
                  {text as string}
                  {text === "API access" && <span style={{ fontSize: 10, fontWeight: 700, background: "rgba(123,47,255,0.15)", color: "#B78FFF", padding: "2px 7px", borderRadius: 100, marginLeft: 4 }}>Dev</span>}
                </li>
              ))}
            </ul>
            <button style={{ width: "100%", padding: 15, borderRadius: 14, fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, cursor: "pointer", background: "transparent", border: "1px solid rgba(255,255,255,0.12)", color: "#F0EEF8", transition: "all 0.3s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}>
              Contact Sales →
            </button>
          </div></Reveal>
        </div>

        <Reveal delay={100}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, flexWrap: "wrap", padding: 28, background: "#1C1C28", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18 }}>
            {["No credit card required to start", "Cancel anytime, no penalties", "14-day free trial on paid plans", "Downgrade or upgrade instantly"].map(text => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#9A98AA" }}>
                <span style={{ color: "#22D46B" }}>✓</span> {text}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
