"use client";

import { useState } from "react";
import Image from "next/image";
import { RefreshCw, Plus, Sparkles, Copy, Clock, Send } from "lucide-react";
import { FaInstagram, FaTiktok, FaFacebook, FaLinkedin, FaYoutube, FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import toast from "react-hot-toast";
import { usePageTitle } from "@/hooks/usePageTitle";

const PLATFORMS = [
  { id: "instagram", label: "Instagram", Icon: FaInstagram },
  { id: "tiktok",    label: "TikTok",    Icon: FaTiktok    },
  { id: "twitter",   label: "Twitter",   Icon: FaXTwitter  },
  { id: "linkedin",  label: "LinkedIn",  Icon: FaLinkedin  },
  { id: "facebook",  label: "Facebook",  Icon: FaFacebook  },
  { id: "youtube",   label: "YouTube",   Icon: FaYoutube   },
  { id: "pinterest", label: "Pinterest", Icon: FaPinterest },
];

const TONES = ["Excited", "Pro", "Casual", "Funny", "Inspire"];

const SAMPLE_CAPTION = `💸 Stop letting money stress run your life. I just launched my Gen Z personal finance course — everything I wished existed at 22.

No boring spreadsheets. Real talk on budgeting, investing & building wealth your way. 🔗 Link in bio!

#PersonalFinance #GenZMoney #FinancialFreedom`;

const MEDIA_ITEMS = [
  { type: "image", ai: true },
  { type: "video", ai: true },
];

type ScheduleMode = "now" | "schedule" | "best";

export default function CreatePostPage() {
  usePageTitle("Create Post");

  const [caption, setCaption]     = useState(SAMPLE_CAPTION);
  const [idea, setIdea]           = useState("Write a post about launching my personal finance course for Gen Z — excited, relatable, with a CTA");
  const [tone, setTone]           = useState("Excited");
  const [selectedPlatforms, setSelectedPlatforms] = useState(new Set(["instagram", "tiktok", "twitter", "linkedin"]));
  const [scheduleMode, setScheduleMode] = useState<ScheduleMode>("best");
  const [aiCaption, setAiCaption] = useState(SAMPLE_CAPTION);
  const [generating, setGenerating] = useState(false);

  const togglePlatform = (id: string) => setSelectedPlatforms(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => { setAiCaption(SAMPLE_CAPTION); setGenerating(false); toast.success("Caption generated!"); }, 1200);
  };

  const handleUseCaption = () => { setCaption(aiCaption); toast.success("Caption applied!"); };
  const handlePublish    = () => { toast.success(`Publishing to ${selectedPlatforms.size} platform${selectedPlatforms.size !== 1 ? "s" : ""}…`); };

  return (
    <div className="p-4 lg:p-6 min-h-full" style={{ background: "#12121a" }}>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">

        <div className="rounded-2xl border border-border overflow-hidden" style={{ background: "#1E1E2E" }}>
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>Compose Post</span>
            <span className="flex items-center gap-1.5 rounded-full text-[11px] font-semibold" style={{ background: "linear-gradient(98.59deg,rgba(0,212,200,0.15) 0%,rgba(123,47,255,0.1) 100%)", border: "1px solid rgba(0,212,200,0.25)", padding: "3px 8px 2px", color: "#00D4C8" }}>
              ✨ AI Assist Active
            </span>
          </div>

          <div className="p-5 flex flex-col gap-5">

            <div className="flex items-center justify-between rounded-lg px-4 py-3.5 gap-3" style={{ background: "linear-gradient(92.46deg,rgba(0,212,200,0.08) 0%,rgba(123,47,255,0.1) 100%)", border: "1px solid #00D4C82E" }}>
              <div className="flex items-center gap-4">
                  <Image src="/icons/✍️.png" alt="AI Post Writer" width={22} height={22} />
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#00D4C8" }}>AI Post Writer</p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>Describe your idea — AI writes the full caption</p>
                </div>
              </div>
              <button onClick={handleGenerate} className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-[9px] text-white cursor-pointer transition-opacity hover:opacity-90 text-[12px] font-semibold"
                style={{ background: "linear-gradient(106.06deg,#00D4C8 0%,#3B8BFF 100%)", fontFamily: "var(--font-sans)" }}>
                <span style={{ color: "#0A0A0F", fontSize: 11, fontWeight: 700 }}>Generate →</span>
              </button>
            </div>

            <div className="rounded-lg p-4" style={{ background: "#232330", border: "1px solid rgba(255,255,255,0.07)" }}>
              <textarea value={caption} onChange={e => setCaption(e.target.value)} rows={5}
                className="w-full bg-transparent outline-none resize-none"
                style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "#f0eef8", lineHeight: 1.7 }} />
            </div>
            <div className="flex items-center justify-between">
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#6B6880" }}>{caption.length} / 2,200</span>
              <div className="flex items-center gap-2">
                <button onClick={() => setCaption("")} className="px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-white/5"
                  style={{ fontFamily: "var(--font-sans)", color: "#8A88A0", border: "1px solid rgba(255,255,255,0.07)" }}>Clear</button>
                <button onClick={() => toast("Regenerating…")} className="flex items-center bg-[#7B2FFF33] gap-1.5 px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-[#7B2FFF55]"
                  style={{ fontFamily: "var(--font-sans)", color: "#B78FFF", border: "1px solid #7B2FFF40" }}>
                  <RefreshCw size={11} /> Regen
                </button>
              </div>
            </div>

            <div>
              <p className="mb-2" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6B6880" }}>Media</p>
              <div className="flex items-center gap-2">
                {MEDIA_ITEMS.map((item, i) => (
                  <div key={i} className="relative size-15 rounded-[10px] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-80"
                    style={{
                      background: item.type === "image"
                        ? "linear-gradient(135deg,rgba(123,47,255,0.25) 0%,rgba(255,107,74,0.2) 100%)"
                        : "linear-gradient(135deg,rgba(0,212,200,0.2) 0%,rgba(59,139,255,0.2) 100%)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      padding: "14px 0px 12px",
                    }}>
                    {item.type === "image" ? <Image src="/icons/🖼️.png" alt="Image" width={26} height={26} /> : <Image src="/icons/🎬.png" alt="Video" width={24} height={24} />}
                    {item.ai && <span className="absolute bottom-0.5 right-0.5 text-[8px] font-bold" style={{ background: "rgba(0,212,200,0.85)", borderRadius: 3, padding: "1px 4px", color: "#0A0A0F" }}>AI</span>}
                  </div>
                ))}
                <button onClick={() => toast("Add media")} className="size-15 rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-white/5"
                  style={{ border: "1px solid #FFFFFF0F", color: "#8A88A0" }}><Plus size={18} /></button>
                <button onClick={() => toast("Duplicate")} className="size-15 rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-white/5"
                  style={{ border: "1px solid #FFFFFF0F", color: "#8A88A0" }}><Copy size={16} /></button>
              </div>
            </div>

            <div>
              <p className="mb-3" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6B6880" }}>Publish To</p>
              <div className="grid grid-cols-4 gap-2">
                {PLATFORMS.map(({ id, label, Icon }) => {
                  const active = selectedPlatforms.has(id);
                  return (
                    <button key={id} onClick={() => togglePlatform(id)}
                      className="flex flex-col items-center justify-center gap-2 py-3.5 rounded-[10px] cursor-pointer transition-all duration-200"
                      style={{ background: active ? "rgba(123,47,255,0.12)" : "#1c1c28", border: `1px solid ${active ? "rgba(123,47,255,0.4)" : "rgba(255,255,255,0.08)"}` }}>
                      <Icon size={17} color="#F0EEF8" />
                      <span style={{ fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: 500, color: active ? "#f0eef8" : "#9A98AA" }}>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-3" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6B6880" }}>Schedule</p>
              <div className="grid grid-cols-3 gap-2">
                {([["now","Post Now"],["schedule","Schedule"],["best","🤖 Best Time"]] as [ScheduleMode,string][]).map(([mode, label]) => (
                  <button key={mode} onClick={() => setScheduleMode(mode)}
                    className="py-2.5 rounded-[10px] text-[12px] font-semibold cursor-pointer transition-all duration-200"
                    style={{
                      fontFamily: "var(--font-sans)",
                      background: scheduleMode === mode
                        ? mode === "best"
                          ? "linear-gradient(135deg,rgba(0,212,200,0.12) 0%,rgba(59,139,255,0.1) 100%)"
                          : "rgba(123,47,255,0.2)"
                        : "#252538",
                      color: scheduleMode === mode
                        ? mode === "best" ? "#00D4C8" : "#f0eef8"
                        : "#6B6880",
                      border: scheduleMode === mode
                        ? `1px solid ${mode === "best" ? "rgba(0,212,200,0.3)" : "rgba(123,47,255,0.45)"}`
                        : "1px solid #FFFFFF0F",
                    }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handlePublish}
              className="w-full py-3.5 rounded-[14px] text-white font-semibold text-[15px] cursor-pointer transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg,#7B2FFF,#5B0FDF)", fontFamily: "var(--font-sans)" }}>
             🚀 Publish to {selectedPlatforms.size} Platform{selectedPlatforms.size !== 1 ? "s" : ""}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">

          <div className="rounded-2xl border border-border overflow-hidden" style={{ background: "#1E1E2E" }}>
            <div className="flex items-center justify-between px-4 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center gap-2">
                <span>🤖</span>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#f0eef8" }}>AI Post Writer</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-1 rounded-full" style={{ background: "rgba(34,212,200,0.12)", color: "#22D4C8", border: "1px solid rgba(34,212,200,0.2)" }}>GPT-4</span>
            </div>
            <div className="p-4 flex flex-col gap-3">
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>Describe your content idea below</p>
              <textarea value={idea} onChange={e => setIdea(e.target.value)} rows={3}
                className="w-full outline-none resize-none rounded-[10px] px-3 py-2.5"
                style={{ background: "#232330", border: "1px solid rgba(255,255,255,0.07)", fontFamily: "var(--font-sans)", fontSize: 12, color: "#f0eef8", lineHeight: 1.6 }} />
              <div className="flex flex-wrap gap-1.5">
                {TONES.map(t => (
                  <button key={t} onClick={() => setTone(t)} className="px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-all"
                    style={{ background: tone === t ? "rgba(123,47,255,0.2)" : "transparent", border: `1px solid ${tone === t ? "#7B2FFF" : "rgba(255,255,255,0.07)"}`, color: tone === t ? "#B78FFF" : "#8A88A0", fontFamily: "var(--font-sans)" }}>
                    {t}
                  </button>
                ))}
              </div>
              <button onClick={handleGenerate} disabled={generating}
                className="w-full py-2.5 rounded-[10px] text-white font-semibold text-[13px] cursor-pointer transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(135deg,#22D4C8,#3B8BFF)", fontFamily: "var(--font-sans)" }}>
                <Sparkles size={13} /> {generating ? "Generating…" : "Generate Post"}
              </button>
              <div className="rounded-[10px] p-3" style={{ background: "#232330", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#f0eef8", lineHeight: 1.65, whiteSpace: "pre-line" }}>{aiCaption}</p>
              </div>
              <button onClick={handleUseCaption}
                className="w-full py-2 rounded-[10px] text-[12px] font-semibold cursor-pointer transition-all hover:opacity-90 flex items-center justify-center gap-1.5"
                style={{ background: "rgba(123,47,255,0.12)", border: "1px solid rgba(123,47,255,0.25)", color: "#B78FFF", fontFamily: "var(--font-sans)" }}>
                ↑ Use this post
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-border overflow-hidden" style={{ background: "#1E1E2E" }}>
            <div className="px-4 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#f0eef8" }}>Instagram Preview</span>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="size-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ background: "linear-gradient(135deg,#7B2FFF,#FF6B4A)" }}>S</div>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 600, color: "#f0eef8" }}>@saramitchell</span>
                </div>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, color: "#7B2FFF" }}>Follow</span>
              </div>
              <div className="w-full rounded-[10px] flex items-center justify-center mb-3" style={{ aspectRatio: "1", background: "linear-gradient(135deg,rgba(123,47,255,0.15),rgba(255,107,74,0.1))", border: "1px solid rgba(255,255,255,0.07)" }}>
                <FaInstagram size={32} color="rgba(255,255,255,0.12)" />
              </div>
              <div className="flex gap-3 mb-2.5">
                <span className="text-[18px] cursor-pointer">🤍</span>
                <span className="text-[18px] cursor-pointer">💬</span>
                <span className="text-[18px] cursor-pointer">➤</span>
                <span className="text-[18px] cursor-pointer ml-auto">🔖</span>
              </div>
              <p className="line-clamp-4" style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#9A98AA", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                <span style={{ color: "#f0eef8", fontWeight: 600 }}>saramitchell</span> {caption.slice(0, 120)}…
              </p>
              {caption.match(/#\w+/g) && (
                <p className="mt-1.5" style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#7B2FFF" }}>
                  {caption.match(/#\w+/g)?.join(" ")}
                </p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
