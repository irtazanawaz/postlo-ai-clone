import { Share2, PenLine, ImageIcon, Video, Images, CalendarClock, Type, BarChart3, Infinity } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram, FaTiktok, FaFacebook, FaLinkedin, FaYoutube, FaPinterest } from "react-icons/fa";

export const HERO_PLATFORMS = [
  { label: "Instagram",   Icon: FaInstagram },
  { label: "TikTok",      Icon: FaTiktok    },
  { label: "Twitter / X", Icon: FaXTwitter  },
  { label: "Facebook",    Icon: FaFacebook  },
  { label: "LinkedIn",    Icon: FaLinkedin  },
  { label: "YouTube",     Icon: FaYoutube   },
  { label: "Pinterest",   Icon: FaPinterest },
];

export const HERO_TABS = [
  { key: "composer", label: "📋 Post Composer" },
  { key: "studio",   label: "✦ AI Studio"      },
] as const;

export const HERO_AI_TOOLS = [
  { emoji: "✏️", label: "AI Post Writer", desc: "Generate captions for any platform", border: "rgba(255,107,74,0.35)", bg: "rgba(255,107,74,0.06)" },
  { emoji: "🎨", label: "AI Image Gen",   desc: "Create stunning visuals instantly",  border: "rgba(123,47,255,0.35)", bg: "rgba(123,47,255,0.06)" },
  { emoji: "🎬", label: "AI Video Gen",   desc: "Turn prompts into short videos",     border: "rgba(59,139,255,0.35)", bg: "rgba(59,139,255,0.06)" },
];

export const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing",      href: "#pricing"      },
];

export const AI_STUDIO_NAV_STYLE = {
  color:      "#c4a0ff",
  border:     "1px solid rgba(123,47,255,0.30)",
  background: "linear-gradient(100deg,rgba(123,47,255,0.18) 0%,rgba(255,107,74,0.12) 100%)",
} as const;

export const STATS = [
  { value: "7x",    label: "Faster Posting Workflow"       },
  { value: "2.4K+", label: "Creators Already Using Postlo" },
  { value: "7",     label: "Platforms Connected At Once"   },
  { value: "98%",   label: "Would Recommend To A Friend"   },
];

export const FEATURE_BADGES = {
  all:    { bg: "rgba(34,212,107,0.12)",  border: "rgba(34,212,107,0.25)",  color: "#22d46b", label: "✓ All Plans"         },
  ai:     { bg: "rgba(123,47,255,0.12)",  border: "rgba(123,47,255,0.3)",   color: "#a78bfa", label: "✓ AI Powered — Paid" },
  agency: { bg: "rgba(255,107,74,0.12)",  border: "rgba(255,107,74,0.3)",   color: "#ff9a7a", label: "✓ Creator & Agency"  },
} as const;

export const FEATURES = [
  { icon: Share2,        badge: FEATURE_BADGES.all,    title: "One-Click Publishing", description: "Write once, publish to all 7 platforms simultaneously. No more logging in and out of every app." },
  { icon: PenLine,       badge: FEATURE_BADGES.ai,     title: "AI Post Writer",        description: "Describe your idea and AI generates platform-optimised captions — Instagram, LinkedIn, TikTok tone-adapted automatically." },
  { icon: ImageIcon,     badge: FEATURE_BADGES.ai,     title: "AI Image Generator",    description: "Generate on-brand visuals from a text prompt. Choose styles, save to gallery and use directly in any post." },
  { icon: Video,         badge: FEATURE_BADGES.ai,     title: "AI Video Generator",    description: "Describe your video, pick style and duration — Postlo generates it ready for Reels, TikTok or Shorts." },
  { icon: Images,        badge: FEATURE_BADGES.all,    title: "Media Gallery",         description: "A personal library for all your AI-generated and uploaded images & videos. Organise, reuse and post directly." },
  { icon: CalendarClock, badge: FEATURE_BADGES.agency, title: "Smart Scheduling",      description: "AI picks the optimal posting time per platform based on when your specific audience is most active." },
  { icon: Type,          badge: FEATURE_BADGES.ai,     title: "Caption Optimizer",     description: "Your caption auto-adapts tone, length and hashtags per platform so every post feels native and organic." },
  { icon: BarChart3,     badge: FEATURE_BADGES.agency, title: "Unified Analytics",     description: "All your cross-platform performance in one clean dashboard — likes, reach, saves and engagement at a glance." },
  { icon: Infinity,      badge: FEATURE_BADGES.all,    title: "7 Platforms",           description: "Instagram, TikTok, Twitter/X, Facebook, LinkedIn, YouTube, Pinterest — more being added every month." },
];

export const HOW_IT_WORKS_STEPS = [
  { number: "01", title: "Connect & Create",     description: "Link your social accounts. Use the composer or AI Studio to write, design or generate your content from scratch." },
  { number: "02", title: "Customise & Schedule", description: "Pick platforms, let AI adapt each caption, and schedule at the optimal time for each platform's algorithm." },
  { number: "03", title: "Post & Analyse",        description: "Publish to all platforms in one click. Track performance across every channel in a single unified dashboard." },
];

export const TESTIMONIALS = [
  { quote: "I used to spend 2 hours a day just reposting the same content. Postlo cut that down to 10 minutes. I genuinely can't imagine my workflow without it.", name: "Sara M.",  role: "Lifestyle Creator · 180K followers", avatarBg: "#7B2FFF33", avatarColor: "#B78FFF" },
  { quote: "The AI caption optimizer is insane. It rewrites my Instagram caption into a Twitter thread automatically. I've grown 40% faster since switching to Postlo.",    name: "James K.", role: "Tech Creator · 95K followers",      avatarBg: "#FF6B4A33", avatarColor: "#FF8F74" },
  { quote: "Finally — a tool that understands creators. The analytics dashboard alone is worth it. I now know exactly which platform is driving my growth.",                 name: "Aisha T.", role: "Fashion Creator · 320K followers",   avatarBg: "#4ADE8026", avatarColor: "#4ADE80" },
];

export const AI_STUDIO_TOOLS = [
  {
    number:      "01",
    label:       "AI Post Writer",
    badgeText:   "✦ Powered by GPT-4 & Claude",
    badge:       { bg: "linear-gradient(97.62deg,rgba(123,47,255,0.18) 0%,rgba(255,107,74,0.1) 100%)", border: "rgba(123,47,255,0.28)", color: "#C4A0FF" },
    title:       "YOUR IDEA → SCROLL-STOPPING CAPTION",
    description: "Just describe what you want to say. Postlo AI generates an on-brand caption that drives real engagement — adapted per platform automatically.",
    bullets:     ["Multiple tone options — casual, professional, witty", "Platform-specific length optimisation", "Built-in hashtag and emoji suggestions", "Supports 25+ languages"],
  },
  {
    number:      "02",
    label:       "AI Image Generator",
    badgeText:   "✦ Powered by DALL·E & Stable Diffusion",
    badge:       { bg: "linear-gradient(96.11deg,rgba(255,107,74,0.18) 0%,rgba(255,179,71,0.1) 100%)", border: "rgba(255,107,74,0.28)", color: "#FFAA90" },
    title:       "TYPE A PROMPT. GET A POST-READY IMAGE.",
    description: "Describe the visual you have in mind and Postlo AI generates stunning, high-resolution images tailored for your content — in seconds.",
    bullets:     ["Photorealistic, illustrated, or branded styles", "Multiple aspect ratios (square, portrait, landscape)", "Auto-saved to your Media Gallery", "Edit and regenerate with one click"],
  },
  {
    number:      "03",
    label:       "AI Video Generator",
    badgeText:   "✦ Powered by Sora & Runway",
    badge:       { bg: "linear-gradient(97.89deg,rgba(59,139,255,0.18) 0%,rgba(123,47,255,0.1) 100%)", border: "rgba(59,139,255,0.28)", color: "#90BCFF" },
    title:       "FROM PROMPT TO VIRAL VIDEO — IN MINUTES.",
    description: "Describe your video idea and Postlo AI brings it to life. Animated scenes, transitions and captions — all generated automatically, ready to post.",
    bullets:     ["Short-form vertical (9:16) for Reels & TikTok", "Auto captions and subtitles included", "B-roll and music library built-in", "Export at 1080p — no watermark"],
  },
];

export const FOOTER_NAV: Record<string, string[]> = {
  Product: ["How It Works", "AI Studio", "Media Gallery", "Changelog"],
  Pricing: ["Plans", "For Agencies", "AI Add-ons"],
  Company: ["About", "Support", "Privacy", "Terms"],
};

export const FOOTER_SOCIALS = [
  { Icon: FaXTwitter,  href: "#" },
  { Icon: FaInstagram, href: "#" },
  { Icon: FaTiktok,    href: "#" },
  { Icon: FaYoutube,   href: "#" },
];
