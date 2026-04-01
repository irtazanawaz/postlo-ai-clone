"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { HERO_PLATFORMS, HERO_TABS, HERO_AI_TOOLS } from "@/lib/landing-constants";
import { TabSwitcher } from "@/components/ui";
import Reveal from "@/components/marketing/Reveal";
import { useAuth } from "@clerk/nextjs";

export default function Hero() {
  const { isSignedIn } = useAuth();
  const ctaHref = isSignedIn ? "/overview" : "/sign-in";
  const [activeTab, setActiveTab] = useState<"composer" | "studio">("composer");
  const [activeTool, setActiveTool] = useState(HERO_AI_TOOLS[0].label);
  const [prompt, setPrompt] = useState("");
  const [postText, setPostText] = useState("🔥 Just wrapped the most ambitious video yet — a full day in the life of a creator. Drop a 🎬 if you want it!");
  const [selectedPlatforms, setSelectedPlatforms] = useState(new Set(["📸 Insta", "🎵 TikTok", "💼 LinkedIn", "📘 Facebook"]));

  const togglePlatform = (p: string) => {
    setSelectedPlatforms(prev => {
      const next = new Set(prev);
      next.has(p) ? next.delete(p) : next.add(p);
      return next;
    });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#0a0a0f", paddingTop: 130, paddingBottom: 0 }}>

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

      <Reveal><div className="relative z-10 w-full max-w-4xl mx-auto px-5 text-center">

        <div className="inline-flex items-center gap-2 rounded-full mb-10"
          style={{
            padding: "7px 18px",
            background: "rgba(123,47,255,0.12)",
            border: "1px solid rgba(123,47,255,0.28)",
            borderRadius: 100,
          }}>
          <span style={{ width: 6, height: 6, background: "#7b2fff", borderRadius: 3, flexShrink: 0, display: "inline-block" }} />
          <span style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 500, fontSize: 12, lineHeight: "16px",
            letterSpacing: "0.5px", color: "#c4a0ff",
          }}>
            Now with AI Studio — Write, Generate &amp; Post
          </span>
        </div>

        <h1 className="text-[38px] sm:text-[60px] lg:text-[104px]" style={{
          fontFamily: "var(--font-hero)",
          fontWeight: 500,
          lineHeight: 0.92, letterSpacing: 0,
          textTransform: "uppercase", textAlign: "center",
          marginBottom: 28,
        }}>
          <span style={{ display: "block", color: "#f0eef8" }}>CREATE.</span>
          <span style={{
            display: "block",
            background: "linear-gradient(99.02deg,#FF6B4A 0%,#FFB347 50%,#7B2FFF 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          }}>GENERATE.</span>
          <span style={{
            display: "block",
            background: "linear-gradient(99.18deg,#7B2FFF 0%,#2FFFDC 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          }}>REACH ALL.</span>
        </h1>

        <p style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 300, fontSize: 19, lineHeight: "32px",
          color: "#9a98aa", textAlign: "center",
          maxWidth: 640, margin: "0 auto 40px",
        }}>
          Postlo is the all-in-one creator platform.{" "}
          <span style={{ color: "#f0eef8" }}>Write posts, generate images &amp; videos with AI</span>
          , then publish everything to every platform — in one click.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4" style={{ marginBottom: 40 }}>
          <Link href={ctaHref}
            className="btn-purple-glow text-white font-semibold transition-all hover:-translate-y-0.5 w-full sm:w-auto text-center"
            style={{ background: "linear-gradient(135deg,#7b2fff,#5b0fdf)", padding: "15px 36px", borderRadius: 100, fontSize: 15 }}>
            Start Free — No Card Needed →
          </Link>
          <a href="/how-it-works"
            className="font-medium transition-all hover:-translate-y-0.5 hover:text-white w-full sm:w-auto text-center"
            style={{ border: "1px solid rgba(255,255,255,0.13)", padding: "15px 36px", borderRadius: 100, fontSize: 15, color: "#f0eef8" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.2)"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
            See How It Works
          </a>
        </div>

        <TabSwitcher
          tabs={HERO_TABS}
          active={activeTab}
          onChange={(key) => setActiveTab(key as "composer" | "studio")}
          className="mb-6"
        />

        <div className="relative mx-auto" style={{ maxWidth: 800, minHeight: 290 }}>
          <div style={{ background: "#1c1c28", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ height: 3, background: "linear-gradient(90deg, #7B2FFF 0%, #FF6B4A 50%, #2FFFDC 100%)" }} />
            <div className="flex items-center gap-1.75"
              style={{ padding: "13px 20px", background: "#232330", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57", display: "inline-block", flexShrink: 0 }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FEBC2E", display: "inline-block", flexShrink: 0 }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28C840", display: "inline-block", flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#9a98aa", marginLeft: 4 }}>
                {activeTab === "composer" ? "Postlo.ai — Compose Post" : "Postlo.ai — AI Studio"}
              </span>
            </div>

            {activeTab === "composer" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4">
                <div className="rounded-xl p-4 flex flex-col gap-3"
                  style={{ background: "#232330", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 9, letterSpacing: "0.18em", color: "#6b6880", fontWeight: 600, textTransform: "uppercase", textAlign: "center" }}>
                    Your Post
                  </p>
                  <textarea
                    value={postText}
                    onChange={e => setPostText(e.target.value)}
                    rows={3}
                    className="bg-transparent outline-none resize-none w-full text-center"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#f0eef8" }}
                  />
                  <div className="flex justify-center">
                    <button
                      onClick={() => { toast.success("Rewritten with AI!"); setPostText("🔥 Just wrapped the most ambitious video yet — a full day in the life of a creator. Drop a 🎬 if you want it!"); }}
                      className="flex items-center justify-center gap-1.5 cursor-pointer transition-opacity hover:opacity-80"
                      style={{ padding: "8px 13px 7px", background: "rgba(123,47,255,0.15)", border: "1px solid rgba(123,47,255,0.3)", borderRadius: 8, fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", color: "#c4a0ff" }}>
                      ✦ Rewrite with AI
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { key: "📸 Insta",    icon: "/icons/📸.png",  label: "Insta"    },
                      { key: "🎵 TikTok",   icon: "/icons/🎵.png",  label: "TikTok"   },
                      { key: "💼 LinkedIn", icon: "/icons/💼.png",  label: "LinkedIn" },
                      { key: "📘 Facebook", icon: null,              label: "📘 Facebook" },
                      { key: "𝕏 Twitter",  icon: null,              label: "𝕏 Twitter"  },
                    ].map(({ key, icon, label }) => {
                      const active = selectedPlatforms.has(key);
                      return (
                        <span key={key} onClick={() => togglePlatform(key)}
                          className="flex items-center gap-1 cursor-pointer transition-all"
                          style={{
                            padding: "4px 9px 3px", borderRadius: 100, fontSize: 10, fontWeight: 500,
                            background: active ? "#7b2fff" : "#1c1c28",
                            border: "1px solid rgba(255,255,255,0.07)",
                            color: active ? "#fff" : "#6b6880",
                          }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          {icon && <img src={icon} alt={label} width={11} height={11} />}
                          {label}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-xl overflow-hidden flex flex-col"
                  style={{ background: "#232330", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="flex items-center gap-2 px-3 py-2.5"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="size-7 rounded-full flex items-center justify-center text-white font-bold shrink-0 text-[11px]"
                      style={{ background: "linear-gradient(135deg,#7b2fff,#ff6b4a)" }}>
                      A
                    </div>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#f0eef8", fontWeight: 600 }}>ayesha.creates</span>
                    <div className="ml-auto flex gap-0.5">
                      {[0, 1, 2].map(i => <span key={i} className="size-1 rounded-full block" style={{ background: "#6b6880" }} />)}
                    </div>
                  </div>
                  <div className="flex items-center justify-center flex-1"
                    style={{ minHeight: 88, background: "linear-gradient(135deg,rgba(123,47,255,0.35),rgba(255,107,74,0.25))" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/icons/🎬.png" alt="video" width={30} height={30} />
                  </div>
                  <div className="px-3 py-2.5">
                    <p style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "#9a98aa", lineHeight: 1.6 }}>
                      {postText.slice(0, 60)}{postText.length > 60 ? "..." : ""}{" "}
                      <span style={{ color: "#7b2fff" }}>#ContentCreator</span>{" "}
                      <span style={{ color: "#7b2fff" }}>#BTS</span>
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  {HERO_AI_TOOLS.map(({ icon, label, desc, border, bg }) => {
                    const isSelected = activeTool === label;
                    return (
                      <div key={label}
                        onClick={() => setActiveTool(label)}
                        className="rounded-xl p-4 min-w-auto lg:min-w-60 flex flex-col items-center text-center gap-2 cursor-pointer transition-all hover:scale-[1.02]"
                        style={{
                          background: isSelected ? bg : "rgba(255,255,255,0.03)",
                          border: `1px solid ${isSelected ? border : "rgba(255,255,255,0.07)"}`,
                          boxShadow: isSelected ? `0 0 3px ${border}` : "none",
                        }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={icon} alt={label} width={28} height={28} />
                        <p style={{ fontSize: 11, color: "#f0eef8", fontWeight: 600 }}>{label}</p>
                        <p style={{ fontSize: 10, color: "#6b6880", lineHeight: 1.5 }}>{desc}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <input
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    placeholder="Describe what you want to create — post, image or video..."
                    className="bg-transparent outline-none flex-1 text-left"
                    style={{ fontSize: 12, color: "#f0eef8" }}
                  />
                  <button
                    onClick={() => {
                      if (!prompt.trim()) { toast.error("Please describe what you want to create."); return; }
                      toast.success(`${activeTool} — Successfully generated!`);
                      setPrompt("");
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-[12px] font-semibold text-white cursor-pointer transition-opacity hover:opacity-90 shrink-0"
                    style={{ background: "linear-gradient(135deg,#7b2fff,#ff6b4a)" }}>
                    ✦ Generate
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div></Reveal>

      <Reveal>
        <div className="relative z-10 w-full mt-10"
          style={{ background: "#12121a", borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex flex-row flex-wrap justify-center items-center gap-x-3 gap-y-3 px-4 sm:px-16 py-7">
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, lineHeight: "16px", letterSpacing: "1px", textTransform: "uppercase", color: "#6b6880", marginRight: 4 }}>
              Works With
            </span>
            {HERO_PLATFORMS.map(({ label, Icon }) => (
              <div key={label} className="platform-badge flex flex-row items-center cursor-pointer"
                style={{ padding: "8px 18px", gap: 8, background: "#1c1c28", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 100 }}>
                <Icon size={14} color="#f0eef8" />
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 13, lineHeight: "17px", color: "#f0eef8" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
