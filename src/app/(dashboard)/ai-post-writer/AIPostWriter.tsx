"use client";

import { useState } from "react";
import Image from "next/image";
import { RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import PostComposer, { type ScheduleMode } from "@/components/dashboard/PostComposer";

const TONES: string[] = ["Excited", "Pro", "Casual", "Funny", "Inspire"];

type CaptionState = "idle" | "loading" | "done";

async function generateCaption(_params: { idea: string; tone: string; platforms: string[] }): Promise<{ caption: string }> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  return {
    caption: `💸 Stop letting money stress run your life. I just launched my Gen Z personal finance course — everything I wished existed at 22.\n\nNo boring spreadsheets. Real talk on budgeting, investing & building wealth your way. 🔗 Link in bio!\n\n#PersonalFinance #GenZMoney #FinancialFreedom`,
  };
}

const AIPostWriter = () => {
  const [caption, setCaption] = useState("");
  const [idea, setIdea] = useState("");
  const [tone, setTone] = useState("Excited");
  const [selectedAccounts, setSelectedAccounts] = useState<Record<string, Set<string>>>({});
  const [scheduleMode, setScheduleMode] = useState<ScheduleMode>("best");
  const [aiCaption, setAiCaption] = useState("");
  const [captionState, setCaptionState] = useState<CaptionState>("idle");

  const toggleAccount = (platformId: string, accountId: string) => {
    setSelectedAccounts(prev => {
      const current = new Set(prev[platformId] ?? []);
      current.has(accountId) ? current.delete(accountId) : current.add(accountId);
      return { ...prev, [platformId]: current };
    });
  };

  const handleGenerate = async () => {
    if (!idea.trim()) { toast.error("Please describe your content idea first"); return; }
    setCaptionState("loading");
    try {
      const activePlatforms = Object.entries(selectedAccounts)
        .filter(([, set]) => set.size > 0)
        .map(([id]) => id);
      const result = await generateCaption({ idea, tone, platforms: activePlatforms });
      setAiCaption(result.caption);
      setCaptionState("done");
      toast.success("Caption generated!");
    } catch {
      setCaptionState("idle");
      toast.error("Generation failed. Please try again.");
    }
  };

  const totalSelected = Object.values(selectedAccounts).reduce((sum, s) => sum + s.size, 0);
  const handleUseCaption = () => { setCaption(aiCaption); toast.success("Caption applied!"); };
  const handlePublish    = () => { toast.success(`Publishing to ${totalSelected} account${totalSelected !== 1 ? "s" : ""}…`); };

  const generating = captionState === "loading";

  return (
    <div className="p-4 lg:p-6 min-h-full" style={{ background: "#12121a" }}>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">

        {/* Compose Panel */}
        <div className="rounded-2xl border border-border overflow-hidden" style={{ background: "#1E1E2E" }}>
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>Compose Post</span>
            <span className="flex items-center gap-1.5 rounded-full text-[11px] font-semibold"
              style={{ background: "linear-gradient(98.59deg,rgba(0,212,200,0.15) 0%,rgba(123,47,255,0.1) 100%)", border: "1px solid rgba(0,212,200,0.25)", padding: "3px 8px 2px", color: "#00D4C8" }}>
              ✨ AI Assist Active
            </span>
          </div>

          <div className="p-5 flex flex-col gap-5">
            <div className="flex items-center justify-between rounded-lg px-4 py-3.5 gap-3"
              style={{ background: "linear-gradient(92.46deg,rgba(0,212,200,0.08) 0%,rgba(123,47,255,0.1) 100%)", border: "1px solid #00D4C82E" }}>
              <div className="flex items-center gap-4">
                <Image src="/icons/✍️.png" alt="AI Post Writer" width={22} height={22} />
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#00D4C8" }}>AI Post Writer</p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>Describe your idea — AI writes the full caption</p>
                </div>
              </div>
              <button onClick={handleGenerate}
                className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-[9px] text-white cursor-pointer transition-opacity hover:opacity-90 text-[12px] font-semibold"
                style={{ background: "linear-gradient(106.06deg,#00D4C8 0%,#3B8BFF 100%)", fontFamily: "var(--font-sans)" }}>
                <span style={{ color: "#0A0A0F", fontSize: 11, fontWeight: 700 }}>Generate →</span>
              </button>
            </div>

            <div className="rounded-lg p-4" style={{ background: "#232330", border: "1px solid rgba(255,255,255,0.07)" }}>
              <textarea
                placeholder="e.g. Launching my personal finance course for Gen Z — excited, relatable, with a CTA"
                value={caption}
                onChange={e => setCaption(e.target.value)}
                rows={5}
                className="w-full bg-transparent outline-none resize-none"
                style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "#f0eef8", lineHeight: 1.7 }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#6B6880" }}>{caption.length} / 2,200</span>
              <div className="flex items-center gap-2">
                <button onClick={() => setCaption("")}
                  className="px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-white/5"
                  style={{ fontFamily: "var(--font-sans)", color: "#8A88A0", border: "1px solid rgba(255,255,255,0.07)" }}>
                  Clear
                </button>
                <button onClick={handleGenerate}
                  className="flex items-center bg-[#7B2FFF33] gap-1.5 px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-[#7B2FFF55]"
                  style={{ fontFamily: "var(--font-sans)", color: "#B78FFF", border: "1px solid #7B2FFF40" }}>
                  <RefreshCw size={11} /> Regen
                </button>
              </div>
            </div>

            <PostComposer
              selectedAccounts={selectedAccounts}
              onToggleAccount={toggleAccount}
              scheduleMode={scheduleMode}
              onScheduleModeChange={setScheduleMode}
              onPublish={handlePublish}
            />
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="flex flex-col gap-4">

          {/* AI Writer Panel */}
          <div className="rounded-2xl border border-border overflow-hidden" style={{ background: "#1E1E2E" }}>
            <div className="flex items-center justify-start gap-3 px-4 py-3.5">
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#f0eef8" }}>✍️ AI Post Writer</span>
              <span className="text-[10px] font-bold px-2 py-1 rounded-full"
                style={{ background: "rgba(34,212,200,0.12)", color: "#22D4C8", border: "1px solid rgba(34,212,200,0.2)" }}>
                GPT-4
              </span>
            </div>
            <div className="px-4 flex flex-col gap-3">
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#8A88A0" }}>Describe your content idea below</p>
              <textarea
                value={idea}
                onChange={e => setIdea(e.target.value)}
                rows={3}
                placeholder="e.g. Launching my personal finance course for Gen Z — excited, relatable, with a CTA"
                className="w-full outline-none resize-none rounded-[10px] px-3 py-2.5"
                style={{ background: "#252538", border: "1px solid #FFFFFF0F", fontFamily: "var(--font-sans)", fontSize: 12, color: "#F0EEF8", lineHeight: 1.6 }}
              />
              <div className="flex flex-wrap gap-1.5">
                {TONES.map(t => (
                  <button key={t} onClick={() => setTone(t)}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-all"
                    style={{ background: tone === t ? "#7B2FFF" : "transparent", border: `1px solid ${tone === t ? "#7B2FFF" : "rgba(255,255,255,0.07)"}`, color: tone === t ? "#F0EEF8" : "#8A88A0", fontFamily: "var(--font-sans)" }}>
                    {t}
                  </button>
                ))}
              </div>
              <button onClick={handleGenerate} disabled={generating}
                className="w-full py-2.5 rounded-[10px] text-white font-semibold text-[13px] cursor-pointer transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(97.38deg, #00D4C8 0%, #3B8BFF 100%)", fontFamily: "var(--font-sans)" }}>
                ✨ {generating ? "Generating…" : "Generate Post"}
              </button>
              <div className="rounded-[10px] p-3 min-h-20 flex items-center justify-center" style={{ background: "#252538", border: "1px solid #FFFFFF0F" }}>
                {captionState === "idle" && (
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#4A4860", textAlign: "center" }}>
                    Your generated caption will appear here
                  </p>
                )}
                {captionState === "loading" && (
                  <div className="flex gap-1">
                    {["#00D4C8", "#7B6FFF", "#7B2FFF"].map((color, i) => (
                      <div key={i} className="rounded-full" style={{ width: 4, height: 4, background: color, animation: `dot-pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                    ))}
                    <style>{`@keyframes dot-pulse { 0%,80%,100%{opacity:.3;transform:scale(.8)} 40%{opacity:1;transform:scale(1.2)} }`}</style>
                  </div>
                )}
                {captionState === "done" && (
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#F0EEF8", lineHeight: 1.65, whiteSpace: "pre-line", width: "100%" }}>
                    {aiCaption}
                  </p>
                )}
              </div>
              <button onClick={handleUseCaption} disabled={captionState !== "done"}
                className="w-full py-2 mb-5 rounded-[10px] text-[12px] font-semibold cursor-pointer transition-all hover:opacity-90 flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: "#7B2FFF26", border: "1px solid #7B2FFF4D", color: "#B78FFF", fontFamily: "var(--font-sans)" }}>
                ↑ Use this post
              </button>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="rounded-2xl border border-border pb-2" style={{ background: "#1E1E2E" }}>
            <div className="px-4 py-3.5">
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#F0EEF8" }}>Post Preview</span>
            </div>
            <div className="px-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="size-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ background: "linear-gradient(135deg,#7B2FFF,#FF6B4A)" }}>
                    S
                  </div>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 600, color: "#f0eef8" }}>@saramitchell</span>
                </div>
              </div>
              <div className="w-full rounded-[10px] flex items-center justify-center mb-3"
                style={{ aspectRatio: "1", background: "linear-gradient(135deg, rgba(123,47,255,0.2) 0%, rgba(255,107,74,0.15) 100%)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <Image src="/icons/💸.png" alt="preview" width={48} height={48} />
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
};

export default withPageTitle("AI Post Writer", AIPostWriter);
