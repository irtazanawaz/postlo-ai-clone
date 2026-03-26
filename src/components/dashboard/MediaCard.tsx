"use client";

export type MediaType = "image" | "video";

export interface MediaItem {
  id: string;
  title: string;
  date: string;
  type: MediaType;
  gradient: string;
  icon: string; // path to /icons/
  prompt?: string;
}

const IMG_BADGE = { label: "IMG", bg: "#7B2FFF", color: "#fff" };
const VID_BADGE = { label: "VID", bg: "#FF6B4A", color: "#fff" };

interface MediaCardProps {
  item: MediaItem;
  selected: boolean;
  onClick: () => void;
}

export default function MediaCard({ item, selected, onClick }: MediaCardProps) {
  const badge = item.type === "image" ? IMG_BADGE : VID_BADGE;

  return (
    <div
      onClick={onClick}
      className="relative rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:scale-[1.01] hover:brightness-110"
      style={{
        background: item.gradient,
        border: selected ? "2px solid #7B2FFF" : "2px solid transparent",
        boxShadow: selected ? "0 0 0 1px #7B2FFF40, 0 4px 24px rgba(123,47,255,0.3)" : "none",
        aspectRatio: "3 / 3.3",
      }}>

      <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded-[4px] text-[9px] font-bold z-10"
        style={{ background: badge.bg, color: badge.color, fontFamily: "var(--font-sans)", letterSpacing: "0.5px" }}>
        {badge.label}
      </span>

      <div className="absolute inset-0 flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.icon} alt="" width={34} height={34} style={{ objectFit: "contain" }} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-3 py-3"
        style={{ background: "#12121A" }}>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 600, color: "#F0EEF8", lineHeight: 1.3 }}>
          {item.title}
        </p>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "#8A88A0", marginTop: 3 }}>
          {item.date}
        </p>
      </div>
    </div>
  );
}
