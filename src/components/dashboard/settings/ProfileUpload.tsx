"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Users2Icon } from "lucide-react";

export default function ProfileUpload() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatar(URL.createObjectURL(file));
  };

  const handleReset = () => {
    setAvatar(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
      <div
        className="shrink-0 overflow-hidden flex items-center justify-center"
        style={{ width: 100, height: 100, borderRadius: 6, border: !avatar ? "2px solid rgba(123,47,255,0.6)" : "none" }}>
        {avatar
          ? <Image src={avatar} alt="avatar" width={100} height={100} className="w-full h-full object-cover" unoptimized />
          : <Users2Icon size={70} strokeWidth={1.5} color="rgba(255,255,255,0.4)" />
        }
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <input
            ref={fileRef}
            type="file"
            accept=".jpg,.jpeg,.gif,.png"
            className="hidden"
            onChange={handleFile}
          />
          <button
            onClick={() => fileRef.current?.click()}
            className="flex-1 sm:flex-none flex flex-row justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90 whitespace-nowrap"
            style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "linear-gradient(106.53deg, #7B2FFF 0%, #5B0FDF 100%)", borderRadius: 9, color: "#fff" }}>
            Upload new photo
          </button>
          <button
            onClick={handleReset}
            className="flex flex-row items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 whitespace-nowrap"
            style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "rgba(168,170,174,0.16)", borderRadius: 6, color: "#F0EEF8" }}>
            Reset
          </button>
        </div>
        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 15, lineHeight: "22px", color: "#8A88A0" }}>
          Allowed JPG, GIF or PNG. Max size of 800K
        </p>
      </div>
    </div>
  );
}
