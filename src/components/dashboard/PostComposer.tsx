"use client";

import { FaInstagram, FaTiktok, FaFacebook, FaLinkedin, FaYoutube, FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import toast from "react-hot-toast";
import DateTimePicker from "@/components/ui/DateTimePicker";
import MediaUploader from "@/components/dashboard/MediaUploader";


export type ScheduleMode = "now" | "schedule" | "best";

interface Platform {
  id: string;
  label: string;
  Icon: React.ElementType;
}

interface ScheduleTab {
  mode: ScheduleMode;
  label: string;
}

export interface PostComposerProps {
  selectedPlatforms: Set<string>;
  onTogglePlatform: (id: string) => void;
  scheduleMode: ScheduleMode;
  onScheduleModeChange: (mode: ScheduleMode) => void;
  platformCount: number;
  onPublish: () => void;
  onScheduledAtChange?: (value: string) => void;
}


const PLATFORMS: Platform[] = [
  { id: "instagram", label: "Instagram", Icon: FaInstagram },
  { id: "tiktok",    label: "TikTok",    Icon: FaTiktok    },
  { id: "twitter",   label: "Twitter",   Icon: FaXTwitter  },
  { id: "linkedin",  label: "LinkedIn",  Icon: FaLinkedin  },
  { id: "facebook",  label: "Facebook",  Icon: FaFacebook  },
  { id: "youtube",   label: "YouTube",   Icon: FaYoutube   },
  { id: "pinterest", label: "Pinterest", Icon: FaPinterest },
];

const SCHEDULE_TABS: ScheduleTab[] = [
  { mode: "now",      label: "Post Now"     },
  { mode: "schedule", label: "Schedule"     },
  { mode: "best",     label: "🤖 Best Time" },
];

export default function PostComposer({
  selectedPlatforms,
  onTogglePlatform,
  scheduleMode,
  onScheduleModeChange,
  platformCount,
  onPublish,
  onScheduledAtChange,
}: PostComposerProps) {
  return (
    <>
      <div>
        <p className="mb-2" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6B6880" }}>Media</p>
        <MediaUploader />
      </div>

      <div>
        <p className="mb-3" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6B6880" }}>Publish To</p>
        <div className="grid grid-cols-4 gap-2">
          {PLATFORMS.map(({ id, label, Icon }) => {
            const active = selectedPlatforms.has(id);
            return (
              <button key={id} onClick={() => onTogglePlatform(id)}
                className="flex flex-col items-center justify-center gap-2 py-3.5 rounded-[10px] cursor-pointer transition-all duration-200"
                style={{ background: active ? "rgba(123,47,255,0.12)" : "#252538", border: `1px solid ${active ? "rgba(123,47,255,0.4)" : "rgba(255,255,255,0.08)"}` }}
                onMouseEnter={e => { if (!active) { const b = e.currentTarget; b.style.background = "rgba(123,47,255,0.08)"; b.style.borderColor = "rgba(123,47,255,0.25)"; } }}
                onMouseLeave={e => { if (!active) { const b = e.currentTarget; b.style.background = "#252538"; b.style.borderColor = "rgba(255,255,255,0.08)"; } }}>
                <Icon size={17} color={active ? "#B78FFF" : "#9A98AA"} />
                <span style={{ fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: 500, color: active ? "#f0eef8" : "#9A98AA" }}>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-3" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#6B6880" }}>Schedule</p>
        <div className="grid grid-cols-3 gap-2">
          {SCHEDULE_TABS.map(({ mode, label }) => {
            const isActive = scheduleMode === mode;
            const isBest = mode === "best";
            return (
              <button key={mode} onClick={() => onScheduleModeChange(mode)}
                className={[
                  "py-2.5 rounded-[10px] text-[12px] font-semibold cursor-pointer transition-all duration-200 border",
                  isActive
                    ? isBest
                      ? "text-[#00D4C8] border-[rgba(0,212,200,0.3)] bg-[linear-gradient(135deg,rgba(0,212,200,0.12)_0%,rgba(59,139,255,0.1)_100%)]"
                      : "bg-[rgba(123,47,255,0.2)] text-[#f0eef8] border-[rgba(123,47,255,0.45)]"
                    : "bg-[#252538] text-[#6B6880] border-[#FFFFFF0F] hover:bg-[rgba(123,47,255,0.08)] hover:border-[rgba(123,47,255,0.2)] hover:text-[#9A98AA]",
                ].join(" ")}
                style={{ fontFamily: "var(--font-sans)" }}>
                {label}
              </button>
            );
          })}
        </div>

        {scheduleMode === "schedule" && (
          <div style={{paddingTop:'14px'}}>
            <DateTimePicker onChange={onScheduledAtChange} />
          </div>
        )}
      </div>

      {/* Publish Button */}
      <button onClick={onPublish}
        className="w-full py-3.5 rounded-[14px] text-white font-semibold text-[15px] cursor-pointer transition-opacity hover:opacity-90 flex items-center justify-center gap-2"
        style={{ background: "linear-gradient(135deg,#7B2FFF,#5B0FDF)", fontFamily: "var(--font-sans)" }}>
        🚀 Publish to {platformCount} Platform{platformCount !== 1 ? "s" : ""}
      </button>
    </>
  );
}
