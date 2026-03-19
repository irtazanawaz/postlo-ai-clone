"use client";

import { useState } from "react";
import Reveal from "@/components/landing/Reveal";
import { HOW_IT_WORKS_FEATURES } from "@/lib/landing-constants";

function PlatformsVisual() {
  const platforms = [
    { icon: "📸", name: "Instagram", on: true  },
    { icon: "🎵", name: "TikTok",    on: true  },
    { icon: "𝕏",  name: "Twitter",  on: true  },
    { icon: "💼", name: "LinkedIn",  on: true  },
    { icon: "👥", name: "Facebook",  on: true  },
    { icon: "▶️", name: "YouTube",   on: false },
  ];
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
      {platforms.map(({ icon, name, on }) => (
        <div key={name}
          onMouseEnter={() => setHovered(name)}
          onMouseLeave={() => setHovered(null)}
          style={{ background: hovered === name ? "rgba(123,47,255,0.07)" : "#232330", border: `1px solid ${hovered === name ? "rgba(123,47,255,0.3)" : "rgba(255,255,255,0.07)"}`, borderRadius: 14, padding: 16, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, transition: "all 0.3s", cursor: "default", transform: hovered === name ? "translateY(-2px)" : "none" }}>
          <span style={{ fontSize: 24 }}>{icon}</span>
          <span style={{ fontSize: 11, fontWeight: 500, color: "#9A98AA" }}>{name}</span>
          <span style={{ fontSize: 9, fontWeight: 600, padding: "2px 8px", borderRadius: 100, background: on ? "rgba(34,212,107,0.1)" : "rgba(255,255,255,0.05)", color: on ? "#22D46B" : "#6B6880" }}>{on ? "Live" : "Connect"}</span>
        </div>
      ))}
    </div>
  );
}

function ComposeVisual() {
  return (
    <div style={{ background: "#232330", borderRadius: 14, border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden" }}>
      <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", gap: 6 }}>
        {["#FF5F57","#FEBC2E","#28C840"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
      </div>
      <div style={{ padding: 18 }}>
        <div style={{ fontSize: 13, color: "#F0EEF8", lineHeight: 1.6, marginBottom: 14 }}>🔥 Behind the scenes of my biggest video yet. Everything creators don&apos;t show you... Drop a 🎬 if you want it!</div>
        <div style={{ width: "100%", height: 90, background: "linear-gradient(135deg,rgba(123,47,255,0.25),rgba(255,107,74,0.2))", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 14 }}>🎬</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {[["📸 Insta",true],["🎵 TikTok",true],["💼 LinkedIn",true],["𝕏 Twitter",false]].map(([label, on]) => (
            <span key={label as string} style={{ padding: "3px 10px", borderRadius: 100, fontSize: 10, fontWeight: 600, background: on ? "#7B2FFF" : "#1C1C28", color: on ? "white" : "#6B6880", border: on ? "none" : "1px solid rgba(255,255,255,0.07)" }}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScheduleVisual() {
  const items = [
    { time: "9:00 AM",  title: "Morning motivation reel 🌅", icons: ["📸","🎵"],           live: true  },
    { time: "12:30 PM", title: "Tutorial carousel drop 🛠️",  icons: ["📸","💼"],           live: false },
    { time: "6:00 PM",  title: "Behind the scenes video 🎬", icons: ["📸","🎵","💼","👥"], live: false },
    { time: "9:00 PM",  title: "Community Q&A thread 💬",    icons: ["𝕏","💼"],            live: false },
  ];
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {items.map(({ time, title, icons, live }) => (
        <div key={time}
          onMouseEnter={() => setHovered(time)}
          onMouseLeave={() => setHovered(null)}
          style={{ display: "flex", alignItems: "center", gap: 14, background: "#232330", border: `1px solid ${hovered === time ? "rgba(123,47,255,0.2)" : "rgba(255,255,255,0.07)"}`, borderRadius: 12, padding: "14px 16px", transition: "all 0.3s" }}>
          <span style={{ fontFamily: "var(--font-hero)", fontSize: 13, fontWeight: 700, color: "#9A98AA", minWidth: 60 }}>{time}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 3 }}>{title}</div>
            <div style={{ display: "flex", gap: 4 }}>{icons.map(ic => <span key={ic} style={{ fontSize: 12 }}>{ic}</span>)}</div>
          </div>
          <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 100, background: live ? "rgba(34,212,107,0.12)" : "rgba(123,47,255,0.15)", color: live ? "#22D46B" : "#B78FFF" }}>{live ? "● Live" : "Scheduled"}</span>
        </div>
      ))}
    </div>
  );
}

function AnalyticsVisual() {
  const bars = [
    { h: "45%", bg: "linear-gradient(to top,rgba(123,47,255,0.5),rgba(123,47,255,0.2))",  label: "Mon" },
    { h: "65%", bg: "linear-gradient(to top,rgba(255,107,74,0.5),rgba(255,107,74,0.2))",  label: "Tue" },
    { h: "40%", bg: "linear-gradient(to top,rgba(123,47,255,0.4),rgba(123,47,255,0.15))", label: "Wed" },
    { h: "80%", bg: "linear-gradient(to top,rgba(255,107,74,0.6),rgba(255,107,74,0.25))", label: "Thu" },
    { h: "55%", bg: "linear-gradient(to top,rgba(123,47,255,0.45),rgba(123,47,255,0.18))",label: "Fri" },
    { h: "90%", bg: "linear-gradient(to top,#7B2FFF,rgba(123,47,255,0.4))",               label: "Sat" },
    { h: "70%", bg: "linear-gradient(to top,rgba(255,107,74,0.55),rgba(255,107,74,0.2))", label: "Sun" },
  ];
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 100, marginBottom: 12 }}>
        {bars.map(({ h, bg, label }) => (
          <div key={label}
            onMouseEnter={() => setHovered(label)}
            onMouseLeave={() => setHovered(null)}
            style={{ flex: 1, height: h, background: bg, borderRadius: "6px 6px 0 0", transition: "all 0.3s", cursor: "default", opacity: hovered === label ? 0.85 : 1, transform: hovered === label ? "scaleY(1.05)" : "scaleY(1)", transformOrigin: "bottom" }} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {bars.map(({ label }) => (
          <div key={label} style={{ flex: 1, textAlign: "center", fontSize: 9, color: "#6B6880" }}>{label}</div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
        {[{val:"+34%",label:"Reach Growth",color:"#22D46B"},{val:"12.4K",label:"Total Engagements",color:"#F0EEF8"},{val:"6.8%",label:"Avg Eng. Rate",color:"#FF6B4A"}].map(({ val, label, color }) => (
          <div key={label} style={{ background: "#232330", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: "12px 14px", flex: 1 }}>
            <div style={{ fontFamily: "var(--font-hero)", fontSize: 18, fontWeight: 800, letterSpacing: -0.5, color }}>{val}</div>
            <div style={{ fontSize: 10, color: "#9A98AA", marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function HowItWorksFeatures() {
  return (
    <section style={{ padding: "100px 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 60 }}>
            <div>
              <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 14 }}>Features In Depth</p>
              <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,60px)", lineHeight: "63px", textTransform: "uppercase", letterSpacing: 0, color: "#f0eef8" }}>Everything under the hood</h2>
            </div>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 16, lineHeight: "27px", color: "#9a98aa", maxWidth: 400 }}>Every feature is designed specifically around how real content creators actually work.</p>
          </div>
        </Reveal>

        {HOW_IT_WORKS_FEATURES.map(({ num, label, title, desc, bullets, reverse, visual }) => (
          <Reveal key={num}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center", marginBottom: 100 }}>
              <div style={{ order: reverse ? 2 : 1, background: "#1C1C28", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 24, overflow: "hidden", position: "relative" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,#7B2FFF,#FF6B4A)" }} />
                <div style={{ padding: 32 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#6B6880", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="pulse-dot" style={{ width: 8, height: 8, background: "#22D46B", borderRadius: "50%", display: "inline-block" }} />
                    {visual === "platforms" && "Connected Platforms"}
                    {visual === "compose"   && "Post Composer"}
                    {visual === "schedule"  && "Scheduled Queue — Today"}
                    {visual === "analytics" && "Engagement This Week"}
                  </div>
                  {visual === "platforms" && <PlatformsVisual />}
                  {visual === "compose"   && <ComposeVisual />}
                  {visual === "schedule"  && <ScheduleVisual />}
                  {visual === "analytics" && <AnalyticsVisual />}
                </div>
              </div>
              <div style={{ order: reverse ? 1 : 2 }}>
                <div style={{ fontFamily: "var(--font-hero)", fontSize: 80, fontWeight: 800, letterSpacing: -4, lineHeight: 1, color: "#1C1C28", marginBottom: -10, userSelect: "none" }}>{num}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 14 }}>{label}</div>
                <div style={{ fontFamily: "var(--font-hero)", fontWeight: 500, textTransform: "uppercase", letterSpacing: 0, fontSize: 36, lineHeight: 1.1, marginBottom: 16 }}>{title}</div>
                <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 16, lineHeight: "27px", color: "#9a98aa", marginBottom: 24 }}>{desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {bullets.map(b => (
                    <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 14, color: "#9a98aa" }}>
                      <span style={{ color: "#22D46B", flexShrink: 0, marginTop: 2 }}>✓</span> {b}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
