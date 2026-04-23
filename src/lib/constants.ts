import { Camera, Music2, Play } from "lucide-react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { PlatformKey } from "@/types/overview";

export const OVERVIEW_QUICK_ACTIONS = [
  { iconSrc: "/icons/✏️.png",            label: "New Post",  sub: "Write & publish",  href: "/create-post"        },
  { iconSrc: "/icons/✍️.png",            label: "AI Write",  sub: "GPT-4 powered",    href: "/ai-post-writer"     },
  { iconSrc: "/icons/imgepost-icon.png", label: "AI Image",  sub: "Generate visuals", href: "/ai-image-studio"    },
  { iconSrc: "/icons/vedio-icon.png",    label: "AI Video",  sub: "Prompt to video",  href: "/ai-video-generator" },
];

export const PLATFORM_ICON: Record<PlatformKey, React.ElementType> = {
  ig: Camera, tk: Music2, tw: FaXTwitter, li: FaLinkedin, fb: FaFacebook, yt: Play,
};

export const OVERVIEW_RECENT_POSTS = [
  { thumb: "/icons/🌅.png", caption: "Morning routine for creators — aesthetic, calm, productive vibes ✨",  platforms: ["ig", "tk", "yt"] as PlatformKey[], tags: [{ label: "AI Video",   color: "#B78FFF", bg: "rgba(123,47,255,0.15)"  }, { label: "Live",      color: "#22D46B", bg: "rgba(34,212,107,0.12)"  }] },
  { thumb: "/icons/💸.png", caption: "Stop letting money stress run your life — Gen Z finance tips 💰",      platforms: ["ig", "tw", "li"] as PlatformKey[], tags: [{ label: "AI Written", color: "#7BB3FF", bg: "rgba(59,139,255,0.15)"  }, { label: "Live",      color: "#22D46B", bg: "rgba(34,212,107,0.12)"  }] },
  { thumb: "/icons/🖥️.png", caption: "Futuristic desk setup — neon, minimal, productive. Which is yours?",  platforms: ["ig", "tw"]       as PlatformKey[], tags: [{ label: "AI Image",  color: "#22D4C8", bg: "rgba(34,212,200,0.12)"  }, { label: "Scheduled", color: "#FF9D4A", bg: "rgba(255,157,74,0.15)"  }] },
  { thumb: "/icons/🌿.png", caption: "Eco-friendly home office setup — bamboo, plants, minimal waste 🌱",    platforms: ["ig", "fb"]       as PlatformKey[], tags: [{ label: "Draft",     color: "#8A88A0", bg: "rgba(138,136,160,0.12)" }] },
];
