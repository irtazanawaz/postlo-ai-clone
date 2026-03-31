"use client";

import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import ImageCanvas, { type CanvasState, type AspectRatio, type Variations } from "@/components/dashboard/ImageCanvas";

const ASPECT_RATIOS: AspectRatio[] = ["1:1", "16:9", "9:16", "4:5"];
const VARIATION_OPTIONS: Variations[] = [1, 2, 4];

const RECENT_GENERATIONS = [
  { id: "1", gradient: "linear-gradient(135deg, rgba(123, 47, 255, 0.3) 0%, rgba(0, 212, 200, 0.2) 100%)", icon: "/icons/🌅.png" },
  { id: "2", gradient: "linear-gradient(135deg, rgba(255, 107, 74, 0.3) 0%, rgba(255, 180, 70, 0.2) 100%)", icon: "/icons/🖥️.png" },
  { id: "3", gradient: "linear-gradient(135deg, rgba(34, 212, 107, 0.25) 0%, rgba(59, 139, 255, 0.2) 100%)", icon: "/icons/🌿.png" },
  { id: "4", gradient: "linear-gradient(135deg, rgba(0, 212, 200, 0.25) 0%, rgba(123, 47, 255, 0.2) 100%)", icon: "/icons/✨.png" },
];


function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="uppercase mb-2"
      style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, letterSpacing: "0.09em", color: "#8A88A0" }}>
      {children}
    </p>
  );
}

function SelectPill({
  active, onClick, children,
}: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick}
      className="flex-1 py-2 rounded-lg text-[12px] font-semibold cursor-pointer transition-all"
      style={{
        fontFamily: "var(--font-sans)",
        background: active ? "#7B2FFF1F" : "#252538",
        border: active ? "1px solid #7B2FFF4D" : "1px solid #FFFFFF0F",
        color: active ? "#B78FFF" : "#8A88A0",
      }}>
      {children}
    </button>
  );
}

async function generateImage(_params: { prompt: string; aspectRatio: AspectRatio; variations: Variations }): Promise<{ imageUrl: string }> {
  await new Promise(resolve => setTimeout(resolve, 2500));
  return { imageUrl: "" };
}

function AIImageStudio() {

  const [prompt, setPrompt] = useState("");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("1:1");
  const [variations, setVariations] = useState<Variations>(1);
  const [canvasState, setCanvasState] = useState<CanvasState>("idle");
  const [activeAspectRatio, setActiveAspectRatio] = useState<AspectRatio>("1:1");
  const [activeVariations, setActiveVariations] = useState<Variations>(1);
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);

  const runGenerate = async () => {
    setActiveAspectRatio(aspectRatio);
    setActiveVariations(variations);
    setCanvasState("loading");
    try {
      const result = await generateImage({ prompt, aspectRatio, variations });
      setImageUrl(result.imageUrl || undefined);
      setCanvasState("result");
      toast.success("Image generated!");
    } catch {
      setCanvasState("idle");
      toast.error("Generation failed. Please try again.");
    }
  };

  const handleGenerate = () => {
    if (!prompt.trim()) { toast.error("Please describe your image first"); return; }
    runGenerate();
  };
  const handleRegenerate = () => runGenerate();

  const isGenerating = canvasState === "loading";

  return (
    <div className="ai-page-layout">

      <div className="shrink-0 rounded-xl flex flex-col overflow-y-auto pb-2"
        style={{ border: "1px solid #FFFFFF0F", minWidth: 300, background: "#1E1E2E" }}>
        <div className="p-5 flex flex-col gap-5">

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 700, color: "#f0eef8" }}>
                🎨 Image Studio
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-xl text-[10px] font-bold tracking-wide"
              style={{ background: "linear-gradient(105.86deg, rgba(0, 212, 200, 0.15) 0%, rgba(123, 47, 255, 0.1) 100%)", border: "1px solid #00D4C840", color: "#00D4C8", fontFamily: "var(--font-sans)" }}>
              DALL·E 3
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <SectionLabel>Describe your image</SectionLabel>
            </div>
            <textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value.slice(0, 500))}
              placeholder="Futuristic minimalist desk setup, golden hour lighting, coffee mug, subtle neon purple and teal accents, 4K, ultra detailed"
              rows={4}
              className="w-full rounded-xl px-3.5 py-3 resize-none outline-none transition-all"
              style={{
                background: "#252538",
                border: "1px solid #FFFFFF0F",
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                color: "#F0EEF8",
                lineHeight: 1.65,
                padding: "10px 14px",
              }}
              onFocus={e => (e.currentTarget.style.borderColor = "rgba(0,212,200,0.4)")}
              onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}
            />
          </div>

          <div>
            <SectionLabel>Aspect Ratio</SectionLabel>
            <div className="flex gap-1.5">
              {ASPECT_RATIOS.map(r => (
                <SelectPill key={r} active={aspectRatio === r} onClick={() => setAspectRatio(r)}>{r}</SelectPill>
              ))}
            </div>
          </div>

          <div>
            <SectionLabel>Variations</SectionLabel>
            <div className="flex gap-1.5">
              {VARIATION_OPTIONS.map(v => (
                <SelectPill key={v} active={variations === v} onClick={() => setVariations(v)}>{v}</SelectPill>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(99.54deg, #00D4C8 0%, #3B8BFF 100%)",
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "#0A0A0F",
            }}>
            ✨ Generate Image
          </button>
        </div>


        <div className="px-5">
          <SectionLabel>Recent Generations</SectionLabel>
          <div className="grid grid-cols-2 gap-2 mt-1">
            {RECENT_GENERATIONS.map(({ id, gradient, icon }) => (
              <div key={id}
                className="rounded-xl flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-[1.03]"
                style={{ aspectRatio: "1 / 1", background: gradient, border: "1px solid rgba(255,255,255,0.07)" }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(123,47,255,0.5)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}>
                <div className="flex items-center justify-center">
                  <Image src={icon} alt="" width={20} height={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ImageCanvas canvasState={canvasState} onRegenerate={handleRegenerate} aspectRatio={activeAspectRatio} variations={activeVariations} imageUrl={imageUrl} />
    </div>
  );
}

export default withPageTitle("AI Image Studio", AIImageStudio
);
