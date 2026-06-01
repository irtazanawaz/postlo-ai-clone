import { Instagram, Music2, Play, Clapperboard } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FaFacebook, FaLinkedin, FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { PlatformKey } from "@/types/overview";
import { BiPalette } from "react-icons/bi";
import { GoPencil } from "react-icons/go";
import { FaPenToSquare } from "react-icons/fa6";

export type QuickAction = {
  icon: LucideIcon | React.ElementType;
  label: string;
  sub: string;
  href: string;
};

export const OVERVIEW_QUICK_ACTIONS: QuickAction[] = [
  { icon: GoPencil,     label: "New Post",  sub: "Write & publish",   href: "/create-post" },
  { icon: FaPenToSquare,         label: "AI Write",  sub: "GPT-4 powered",     href: "/ai-post-writer" },
  { icon: BiPalette,       label: "AI Image",  sub: "Generate visuals",  href: "/ai-image-studio" },
  { icon: Clapperboard,label: "AI Video",  sub: "Prompt to video",   href: "/ai-video-generator" },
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
