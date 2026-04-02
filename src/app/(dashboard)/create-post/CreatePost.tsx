"use client";

import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import PostComposer, { type ScheduleMode } from "@/components/dashboard/PostComposer";
import { withPageTitle } from "@/lib/hoc/withPageTitle";

interface CreatePostProps {
  initialCaption: string;
}

const CreatePost = ({ initialCaption }: CreatePostProps) => {
  const [caption, setCaption] = useState(initialCaption);
  const [selectedPlatforms, setSelectedPlatforms] = useState(
    new Set(["instagram", "tiktok", "twitter", "linkedin"])
  );
  const [scheduleMode, setScheduleMode] = useState<ScheduleMode>("best");

  const togglePlatform = (id: string) =>
    setSelectedPlatforms(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const handlePublish = () => {
    toast.success(`Publishing to ${selectedPlatforms.size} platform${selectedPlatforms.size !== 1 ? "s" : ""}…`);
  };

  return (
    <div className="p-4 lg:p-6 min-h-full" style={{ background: "#12121a" }}>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">

        <div className="rounded-2xl border border-border overflow-hidden" style={{ background: "#1E1E2E" }}>
          <div className="flex items-center px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, color: "#f0eef8" }}>
              Compose Post
            </span>
          </div>

          <div className="p-5 flex flex-col gap-5">
            <div className="rounded-lg p-4" style={{ background: "#232330", border: "1px solid rgba(255,255,255,0.07)" }}>
              <textarea
                value={caption}
                onChange={e => setCaption(e.target.value)}
                rows={5}
                className="w-full bg-transparent outline-none resize-none"
                style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "#f0eef8", lineHeight: 1.7 }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#6B6880" }}>
                {caption.length} / 2,200
              </span>
              <button
                onClick={() => setCaption("")}
                className="px-3 py-1 rounded-md text-[12px] cursor-pointer hover:bg-white/5"
                style={{ fontFamily: "var(--font-sans)", color: "#8A88A0", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                Clear
              </button>
            </div>

            <PostComposer
              selectedPlatforms={selectedPlatforms}
              onTogglePlatform={togglePlatform}
              scheduleMode={scheduleMode}
              onScheduleModeChange={setScheduleMode}
              platformCount={selectedPlatforms.size}
              onPublish={handlePublish}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-border pb-2" style={{ background: "#1E1E2E" }}>
            <div className="px-4 py-3.5">
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 13, color: "#F0EEF8" }}>
                Post Preview
              </span>
            </div>
            <div className="px-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className="size-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ background: "linear-gradient(135deg,#7B2FFF,#FF6B4A)" }}
                  >
                    S
                  </div>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 600, color: "#f0eef8" }}>
                    @saramitchell
                  </span>
                </div>
              </div>

              <div
                className="w-full rounded-[10px] flex items-center justify-center mb-3"
                style={{
                  aspectRatio: "1",
                  background: "linear-gradient(135deg, rgba(123,47,255,0.2) 0%, rgba(255,107,74,0.15) 100%)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <Image src="/icons/💸.png" alt="preview" width={48} height={48} />
              </div>

              <p
                className="line-clamp-4"
                style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "#9A98AA", lineHeight: 1.6, whiteSpace: "pre-line" }}
              >
                <span style={{ color: "#f0eef8", fontWeight: 600 }}>saramitchell</span>{" "}
                {caption.slice(0, 120)}…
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

export default withPageTitle("Create Post", CreatePost);
