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
  {
    icon: GoPencil,
    label: "New Post",
    sub: "Write & publish",
    href: "/create-post",
  },
  {
    icon: FaPenToSquare,
    label: "AI Write",
    sub: "GPT-4 powered",
    href: "/ai-post-writer",
  },
  {
    icon: BiPalette,
    label: "AI Image",
    sub: "Generate visuals",
    href: "/ai-image-studio",
  },
  {
    icon: Clapperboard,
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

type PlanFeature = [tick: string, text: string, available?: boolean];

export const STARTER_FEATURES: PlanFeature[] = [
  ["✓", "3 platforms connected", true],
  ["✓", "10 posts per month", true],
  ["✓", "Image & text posts", true],
  ["✓", "Basic analytics", true],
  ["✓", "Post preview", true],
  ["—", "AI caption optimizer", false],
  ["—", "Video & reel support", false],
  ["—", "Smart scheduling", false],
  ["—", "Analytics export", false],
];

export const CREATOR_FEATURES: PlanFeature[] = [
  ["✓", "All 7 platforms connected"],
  ["✓", "Unlimited posts"],
  ["✓", "Image, video, reels, carousels"],
  ["✓", "Advanced analytics"],
  ["✓", "AI caption optimizer"],
  ["✓", "Smart scheduling"],
  ["✓", "Best time suggestions"],
  ["✓", "Analytics PDF export"],
  ["—", "Team members", false],
];

export const AGENCY_FEATURES: PlanFeature[] = [
  ["✓", "Everything in Creator"],
  ["✓", "5 team members"],
  ["✓", "10 brand accounts"],
  ["✓", "White-label PDF reports"],
  ["✓", "Client approval workflows"],
  ["✓", "Priority support (24hr)"],
  ["✓", "API access"],
  ["✓", "Custom integrations"],
  ["✓", "Dedicated account manager"],
];
