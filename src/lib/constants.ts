import { Instagram, Music2, Play } from "lucide-react";
import { FaFacebook, FaLinkedin, FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { PlatformKey } from "@/types/overview";

export const OVERVIEW_QUICK_ACTIONS = [
  {
    iconSrc: "/icons/✏️.png",
    label: "New Post",
    sub: "Write & publish",
    href: "/create-post",
  },
  {
    iconSrc: "/icons/✍️.png",
    label: "AI Write",
    sub: "GPT-4 powered",
    href: "/ai-post-writer",
  },
  {
    iconSrc: "/icons/imgepost-icon.png",
    label: "AI Image",
    sub: "Generate visuals",
    href: "/ai-image-studio",
  },
  {
    iconSrc: "/icons/vedio-icon.png",
    label: "AI Video",
    sub: "Prompt to video",
    href: "/ai-video-generator",
  },
];

export const PLATFORM_ICON: Record<PlatformKey, React.ElementType> = {
  ig: Instagram,
  tk: Music2,
  tw: FaXTwitter,
  li: FaLinkedin,
  fb: FaFacebook,
  yt: Play,
  pt: FaPinterest,
};
