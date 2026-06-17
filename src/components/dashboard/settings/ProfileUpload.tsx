"use client";

import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "@/lib/stores/authStore";
import toast from "react-hot-toast";
import Image from "next/image";
import { Users2Icon } from "lucide-react";

export default function ProfileUpload() {
  const user = useAuthStore((s) => s.user);
  const fileRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (user?.imageUrl && !user.imageUrl.includes("gravatar")) {
      setAvatar(user.imageUrl);
    } else {
      setAvatar(null);
    }
  }, [user]);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 800 * 1024) {
      toast.error("File size must be less than 800KB");
      return;
    }

    const validTypes = ["image/jpeg", "image/jpg", "image/gif", "image/png"];
    const validExtensions = [".jpg", ".jpeg", ".gif", ".png"];
    const ext = "." + file.name.split(".").pop()?.toLowerCase();
    if (!validTypes.includes(file.type) || !validExtensions.includes(ext)) {
      toast.error("Only JPG, GIF, or PNG files are allowed");
      e.target.value = "";
      return;
    }

    setIsUploading(true);
    try {
      toast.error("Avatar upload is not yet supported. Coming soon!");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleReset = async () => {
    if (!avatar) return;
    setAvatar(null);
    if (fileRef.current) fileRef.current.value = "";
    toast.success("Profile photo removed");
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
      <div
        className="shrink-0 overflow-hidden flex items-center justify-center"
        style={{
          width: 100,
          height: 100,
          borderRadius: 6,
          background: "transparent",
          border: !avatar ? "2px solid color-mix(in srgb,var(--color-primary) 60%,transparent)" : "none",
        }}
      >
        {avatar ? (
          <Image
            src={avatar}
            alt="avatar"
            width={100}
            height={100}
            className="w-full h-full object-cover"
            unoptimized
          />
        ) : (
          <Users2Icon
            size={50}
            strokeWidth={1.5}
            color="rgba(138,136,160,0.5)"
          />
        )}
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <input
            ref={fileRef}
            type="file"
            accept=".jpg,.jpeg,.gif,.png"
            className="hidden"
            onChange={handleFile}
            disabled={isUploading}
          />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={isUploading}
            className="flex-1 sm:flex-none flex flex-row justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
            style={{
              fontFamily: "var(--font-sans)",
              padding: "8px 16px 7px",
              background:
                "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
              borderRadius: 9,
              color: "#fff",
            }}
          >
            {isUploading ? "Uploading..." : "Upload new photo"}
          </button>
          <button
            onClick={handleReset}
            disabled={isUploading || !avatar}
            className="flex flex-row items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
            style={{
              fontFamily: "var(--font-sans)",
              padding: "8px 16px 7px",
              background: "rgba(168,170,174,0.16)",
              borderRadius: 6,
              color: "var(--color-off-white)",
            }}
          >
            Reset
          </button>
        </div>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 400,
            fontSize: 15,
            lineHeight: "22px",
            color: "var(--color-muted3)",
          }}
        >
          Allowed JPG, GIF or PNG. Max size of 800K
        </p>
      </div>
    </div>
  );
}
