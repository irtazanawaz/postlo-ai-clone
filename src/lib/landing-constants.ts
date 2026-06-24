import { FaXTwitter } from "react-icons/fa6";
import {
  FaInstagram,
  FaTiktok,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
  FaPinterest,
} from "react-icons/fa";
import {
  Rocket, PenLine, Palette, Clapperboard, Images,
  CalendarDays, Sparkles, BarChart2, Link2,
  UserPlus, Building2, Zap,
  Ticket, Mail, MessageCircle, BookOpen,
  type LucideIcon,
} from "lucide-react";
import { FiLink } from "react-icons/fi";
import type { IconType } from "react-icons";

export const HERO_PLATFORMS = [
  { label: "Instagram", Icon: FaInstagram },
  { label: "TikTok", Icon: FaTiktok },
  { label: "Twitter / X", Icon: FaXTwitter },
  { label: "Facebook", Icon: FaFacebook },
  { label: "LinkedIn", Icon: FaLinkedin },
  { label: "YouTube", Icon: FaYoutube },
  { label: "Pinterest", Icon: FaPinterest },
];

export const HERO_TABS = [
  { key: "composer", label: "📋 Post Composer" },
  { key: "studio", label: "✦ AI Studio" },
] as const;

export const HERO_AI_TOOLS = [
  {
    icon: "/icons/✍️.png",
    label: "AI Post Writer",
    desc: "Generate captions for any platform",
    border: "rgba(255,107,74,0.35)",
    bg: "rgba(255,107,74,0.06)",
  },
  {
    icon: "/icons/🎨.png",
    label: "AI Image Gen",
    desc: "Create stunning visuals instantly",
    border: "rgba(123,47,255,0.35)",
    bg: "rgba(123,47,255,0.06)",
  },
  {
    icon: "/icons/🎬.png",
    label: "AI Video Gen",
    desc: "Turn prompts into short videos",
    border: "rgba(59,139,255,0.35)",
    bg: "rgba(59,139,255,0.06)",
  },
];

export const NAV_LINKS = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blogs", href: "/blogs" },
];

export const AI_STUDIO_NAV_STYLE = {
  color: "#c4a0ff",
  border: "1px solid rgba(123,47,255,0.30)",
  background:
    "linear-gradient(100deg,rgba(123,47,255,0.18) 0%,rgba(255,107,74,0.12) 100%)",
} as const;

export const STATS = [
  {
    value: "7x",
    label: "Faster Content Publishing",
    description:
      "Reduce manual work and manage your posting workflow in minutes, not hours.",
  },
  {
    value: "2,400 +",
    label: "Creators Using Postlo",
    description:
      "Trusted by creators who want to create, schedule, and publish faster.",
  },
  {
    value: "7",
    label: "Social Platforms Connected",
    description:
      "Manage your content across all major channels from one dashboard.",
  },
  {
    value: "98%",
    label: "User Recommendation Rate",
    description:
      "Built to simplify content creation, improve consistency, and save time.",
  },
];

export const FEATURE_BADGES = {
  all: {
    bg: "rgba(34,212,107,0.12)",
    border: "rgba(34,212,107,0.25)",
    color: "#22d46b",
    label: "✓ All Plans",
  },
  ai: {
    bg: "rgba(123,47,255,0.12)",
    border: "rgba(123,47,255,0.3)",
    color: "#a78bfa",
    label: "✓ AI Powered — Paid",
  },
  agency: {
    bg: "rgba(255,107,74,0.12)",
    border: "rgba(255,107,74,0.3)",
    color: "#ff9a7a",
    label: "✓ Creator & Agency",
  },
} as const;

export const FEATURES: { icon: LucideIcon | IconType; badge: typeof FEATURE_BADGES[keyof typeof FEATURE_BADGES]; title: string; description: string }[] = [
  {
    icon: Rocket,
    badge: FEATURE_BADGES.all,
    title: "One-Click Social Media Publishing",
    description:
      "Create your content once and publish it across 7 social media platforms at the same time. Save time, avoid repetitive work, and manage every channel from one dashboard.",
  },
  {
    icon: PenLine,
    badge: FEATURE_BADGES.ai,
    title: "AI Caption Writer for Every Platform",
    description:
      "Turn a simple idea into platform-optimized captions for Instagram, LinkedIn, TikTok, X, and more. Postlo automatically adjusts tone, style, and structure so your content feels native on every channel.",
  },
  {
    icon: Palette,
    badge: FEATURE_BADGES.ai,
    title: "AI Image Generator for Social Content",
    description:
      "Create on-brand images from a simple text prompt. Choose from multiple visual styles, save assets to your media gallery, and use them directly in your social posts without extra design tools.",
  },
  {
    icon: Clapperboard,
    badge: FEATURE_BADGES.ai,
    title: "AI Video Generator for Short-Form Content",
    description:
      "Describe your video idea, select the format and style, and generate short-form videos ready for Reels, TikTok, Shorts, and other vertical content formats.",
  },
  {
    icon: Images,
    badge: FEATURE_BADGES.all,
    title: "Centralized Media Gallery",
    description:
      "Store, organize, and reuse all your AI-generated and uploaded images and videos in one place. Keep your content library easy to manage and ready to publish at any time.",
  },
  {
    icon: CalendarDays,
    badge: FEATURE_BADGES.agency,
    title: "Smart Social Media Scheduling",
    description:
      "Schedule content at the best time for each platform based on audience activity. Postlo helps you publish more strategically so your content has a better chance of reaching the right people.",
  },
  {
    icon: Sparkles,
    badge: FEATURE_BADGES.ai,
    title: "AI Caption Optimization",
    description:
      "Automatically refine your captions for each platform by adjusting tone, length, and hashtag use. Create posts that feel more natural, platform-native, and better suited to your audience.",
  },
  {
    icon: BarChart2,
    badge: FEATURE_BADGES.agency,
    title: "Unified Social Media Analytics",
    description:
      "Track performance across all connected platforms in one dashboard. Monitor reach, engagement, saves, and post performance without switching between multiple analytics tools.",
  },
  {
    icon: FiLink,
    badge: FEATURE_BADGES.all,
    title: "Multi-Platform Publishing Support",
    description:
      "Publish across Instagram, TikTok, X, Facebook, LinkedIn, YouTube, and Pinterest, with more platforms being added as Postlo grows.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Connect Your Accounts and Create Content",
    description:
      "Connect your social media accounts, then use the Post Composer or AI Studio to write captions, generate visuals, and create content from one place.",
  },
  {
    number: "02",
    title: "Customize for Each Platform and Schedule Smarter",
    description:
      "Select your platforms, let AI adjust each caption for channel-specific tone and format, and schedule posts for the times your audience is most active.",
  },
  {
    number: "03",
    title: "Publish and Track Performance",
    description:
      "Publish content across all connected platforms in one click, then monitor engagement and performance from a unified analytics dashboard.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "I used to spend hours manually reposting content across platforms. With Postlo, that process now takes minutes, and my content workflow feels much more manageable.",
    name: "Sara M.",
    role: "Lifestyle Creator · 180K followers",
    avatarBg: "#7B2FFF33",
    avatarColor: "#B78FFF",
  },
  {
    quote:
      "The AI caption optimization feature makes it much easier to adapt content for different platforms. It saves time, improves consistency, and helps me publish more effectively.",
    name: "James K.",
    role: "Tech Creator · 95K followers",
    avatarBg: "#FF6B4A33",
    avatarColor: "#FF8F74",
  },
  {
    quote:
      "Postlo gives me a much clearer view of what is working across platforms. The analytics dashboard helps me make better content decisions with less guesswork.",
    name: "Aisha T.",
    role: "Fashion Creator · 320K followers",
    avatarBg: "#4ADE8026",
    avatarColor: "#4ADE80",
  },
];

export const AI_STUDIO_TOOLS = [
  {
    number: "01",
    label: "AI Post Writer",
    badgeText: "+ Powered by GPT-4 & Claude",
    badge: {
      bg: "linear-gradient(97.62deg,color-mix(in srgb,var(--color-secondary) 15%,transparent) 0%,rgba(255,107,74,0.1) 100%)",
      border: "color-mix(in srgb,var(--color-secondary) 35%,transparent)",
      color: "var(--color-secondary)",
    },
    title: "TURN YOUR IDEA INTO PLATFORM-READY CAPTIONS",
    description:
      "Describe your topic, offer, or content idea, and Postlo generates captions tailored for each platform. From LinkedIn thought leadership posts to Instagram captions and TikTok hooks, every output is adapted for platform-specific style and format.",
    bullets: [
      "Platform-specific tone and formatting",
      "AI-generated hashtag suggestions",
      "Multiple caption variations to choose from",
      "Refine outputs with follow-up prompts",
      "Supports 12+ languages",
    ],
  },
  {
    number: "02",
    label: "AI Image Generator",
    badgeText: "+ Powered by DALL-E & Stable Diffusion",
    badge: {
      bg: "linear-gradient(96.11deg,rgba(255,107,74,0.18) 0%,rgba(255,179,71,0.1) 100%)",
      border: "rgba(255,107,74,0.28)",
      color: "var(--color-primary-dark)",
    },
    title: "GENERATE SOCIAL MEDIA VISUALS FROM A SIMPLE PROMPT",
    description:
      "Create post-ready visuals in seconds with AI. Choose from styles like photorealistic, cinematic, minimal, or illustration, then save every asset directly to your media library for faster publishing.",
    bullets: [
      "10+ visual styles",
      "Auto-sized for different platform formats",
      "Saved directly to your media gallery",
      "Use in posts without extra downloads",
      "Generate multiple options at once",
    ],
  },
  {
    number: "03",
    label: "AI Video Generator",
    badgeText: "+ Powered by Sora & Runway",
    badge: {
      bg: "linear-gradient(97.89deg,rgba(59,139,255,0.18) 0%,color-mix(in srgb,var(--color-secondary) 10%,transparent) 100%)",
      border: "rgba(59,139,255,0.35)",
      color: "#3B8BFF",
    },
    title: "CREATE SHORT-FORM VIDEOS WITHOUT A COMPLEX EDITING WORKFLOW",
    description:
      "Turn a text prompt into ready-to-publish video content for Reels, TikTok, Shorts, and more. Choose the style, format, and duration, and let Postlo generate video assets that fit your content strategy.",
    bullets: [
      "Supports videos from 5 to 60 seconds",
      "9:16, 1:1, and 16:9 aspect ratios",
      "Multiple visual styles available",
      "Auto-captioned with subtitles",
      "Save to gallery and publish faster",
    ],
  },
];

// ─── Pricing page ────────────────────────────────────────────────────────────

export const PRICING_PLANS = {
  starter: { m: 0, y: 0 },
  creator: { m: 19, y: 13 },
  agency: { m: 59, y: 41 },
};

export const PRICING_ADDONS: { icon: LucideIcon; name: string; price: string; desc: string }[] = [
  {
    icon: UserPlus,
    name: "Extra Team Member",
    price: "+$9 / month",
    desc: "Add a collaborator to your Creator account. Full posting access with role-based permissions.",
  },
  {
    icon: Building2,
    name: "Extra Brand Account",
    price: "+$12 / month",
    desc: "Manage an additional brand with its own connected platforms, calendar and analytics.",
  },
  {
    icon: Zap,
    name: "AI Credits Top-Up",
    price: "+$5 / 500 credits",
    desc: "Need more AI caption rewrites or hashtag batches? Top up your AI credits anytime.",
  },
];

export const PRICING_TESTIMONIALS = [
  {
    stars: 5,
    text: '"The Creator plan pays for itself in the first week. I used to pay a VA $200/month just to repost my content. Postlo does it for $19."',
    name: "Raza M.",
    handle: "Travel Creator · 220K followers",
    avatarBg: "rgba(123,47,255,0.2)",
    avatarColor: "#B78FFF",
    initial: "R",
  },
  {
    stars: 5,
    text: '"We manage 6 clients on the Agency plan. The white-label reports alone make it worth the upgrade — clients love getting professional analytics."',
    name: "Nina T.",
    handle: "Social Media Agency · 12 clients",
    avatarBg: "rgba(255,107,74,0.2)",
    avatarColor: "#FFAA90",
    initial: "N",
  },
  {
    stars: 5,
    text: '"Started on free, upgraded to Creator within the first month. The AI caption optimizer alone is worth it — my LinkedIn engagement tripled."',
    name: "Kamil A.",
    handle: "Tech Creator · 45K followers",
    avatarBg: "rgba(34,212,107,0.15)",
    avatarColor: "#7AFFB8",
    initial: "K",
  },
];

export const PRICING_FAQS = [
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes — you can upgrade or downgrade instantly from your account settings. Upgrades are prorated immediately. Downgrades take effect at the end of your current billing cycle so you get full value from your current plan.",
  },
  {
    question: "What happens when I hit the 10-post limit on Starter?",
    answer:
      "You'll get a notification when you're approaching your limit. Once reached, you can continue drafting posts but won't be able to publish until the next month or until you upgrade to Creator.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We offer a full refund within 7 days of your first paid charge if you're not satisfied. After that, we don't offer prorated refunds but you can cancel at any time and retain access until the end of your billing period.",
  },
  {
    question: "Is there a discount for non-profits or students?",
    answer:
      "Yes — we offer a 50% discount for verified students and registered non-profit organizations. Contact our support team with proof and we'll set it up within 24 hours.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, and Apple Pay. For Agency annual plans, we also accept bank transfers. All payments are processed securely through Stripe.",
  },
];

export const PRICING_COMPARE_ROWS: {
  section?: string;
  feature?: string;
  starter?: string | boolean;
  creator?: string | boolean;
  agency?: string | boolean;
}[] = [
  { section: "Publishing" },
  { feature: "Platforms connected", starter: "3", creator: "7", agency: "7" },
  {
    feature: "Posts per month",
    starter: "10",
    creator: "Unlimited",
    agency: "Unlimited",
  },
  { feature: "Image posts", starter: true, creator: true, agency: true },
  { feature: "Video & Reels", starter: false, creator: true, agency: true },
  { feature: "Carousel posts", starter: false, creator: true, agency: true },
  { section: "AI Features" },
  {
    feature: "AI caption optimizer",
    starter: false,
    creator: true,
    agency: true,
  },
  {
    feature: "Smart hashtag suggestions",
    starter: false,
    creator: true,
    agency: true,
  },
  {
    feature: "Best time scheduling AI",
    starter: false,
    creator: true,
    agency: true,
  },
  {
    feature: "Content performance AI",
    starter: false,
    creator: true,
    agency: true,
  },
  { section: "Analytics" },
  { feature: "Basic analytics", starter: true, creator: true, agency: true },
  {
    feature: "Advanced cross-platform analytics",
    starter: false,
    creator: true,
    agency: true,
  },
  { feature: "PDF / CSV export", starter: false, creator: true, agency: true },
  {
    feature: "White-label reports",
    starter: false,
    creator: false,
    agency: true,
  },
  { section: "Team & Collaboration" },
  { feature: "Team members", starter: "1", creator: "1", agency: "5" },
  { feature: "Brand accounts", starter: "1", creator: "1", agency: "10" },
  {
    feature: "Client approval workflows",
    starter: false,
    creator: false,
    agency: true,
  },
  { feature: "API access", starter: false, creator: false, agency: true },
  { section: "Support" },
  { feature: "Community support", starter: true, creator: true, agency: true },
  { feature: "Email support", starter: false, creator: true, agency: true },
  {
    feature: "Priority 24hr support",
    starter: false,
    creator: false,
    agency: true,
  },
  {
    feature: "Dedicated account manager",
    starter: false,
    creator: false,
    agency: true,
  },
];

// ─── How It Works page ───────────────────────────────────────────────────────

export const HOW_IT_WORKS_TIMELINE_STEPS: { icon: LucideIcon | IconType; num: string; title: string; desc: string; tags: { label: string; type: string }[] }[] = [
  {
    icon: FiLink,
    num: "Step 01",
    title: "Connect Your Social Media Accounts",
    desc: "Connect your social profiles quickly through secure OAuth. Postlo does not store your passwords, making it easier and safer to manage Instagram, TikTok, LinkedIn, X, Facebook, YouTube, and Pinterest from one place.",
    tags: [
      { label: "Instagram", type: "purple" },
      { label: "TikTok", type: "purple" },
      { label: "X", type: "purple" },
      { label: "LinkedIn", type: "purple" },
      { label: "Secure OAuth", type: "green" },
    ],
  },
  {
    icon: PenLine,
    num: "Step 02",
    title: "Write Captions Manually or Generate Them with AI",
    desc: "Use Postlo's composer to write your own caption, or let the AI Post Writer create platform-optimized content for you. Simply describe your idea, and Postlo generates tailored captions with platform-specific tone, structure, and hashtag suggestions.",
    tags: [
      { label: "Manual Compose", type: "purple" },
      { label: "AI Post Writer", type: "coral" },
      { label: "Caption Optimization", type: "coral" },
      { label: "Hashtag Suggestions", type: "purple" },
    ],
  },
  {
    icon: Palette,
    num: "Step 03",
    title: "Generate Images and Videos with AI Studio",
    desc: "Use AI Studio to create social media visuals from a simple text prompt. Generate images or short-form videos, choose the style and format you need, and save everything directly to your Media Gallery for faster publishing.",
    tags: [
      { label: "AI Image Generator", type: "coral" },
      { label: "AI Video Generator", type: "coral" },
      { label: "Media Gallery", type: "purple" },
      { label: "10+ Styles", type: "purple" },
    ],
  },
  {
    icon: CalendarDays,
    num: "Step 04",
    title: "Schedule Content at the Best Time for Each Platform",
    desc: "Publish immediately or use Smart Schedule to post at the times your audience is most active. Postlo helps you schedule content more strategically for each platform to improve visibility and engagement.",
    tags: [
      { label: "Post Now", type: "green" },
      { label: "Smart Schedule", type: "coral" },
      { label: "Platform-Specific Timing", type: "purple" },
    ],
  },
  {
    icon: BarChart2,
    num: "Step 05",
    title: "Track Performance from One Unified Dashboard",
    desc: "After publishing, monitor content performance across every connected platform in one analytics dashboard. Track reach, engagement, follower growth, and top-performing content without switching between tools.",
    tags: [
      { label: "📈 Unified Analytics", type: "purple" },
      { label: "📊 Growth Tracking", type: "green" },
      { label: "📄 Exportable Reports", type: "purple" },
    ],
  },
];

export const HOW_IT_WORKS_FEATURES = [
  {
    num: "01",
    label: "Connect",
    reverse: false,
    visual: "platforms",
    badge: "All Plans · Free",
    badgeColor: "green",
    title: "Connect All Your Platforms in One Dashboard",
    desc: "Stop switching between multiple apps to manage your content. Postlo lets you connect your social media accounts securely through OAuth, monitor account status in real time, and manage publishing from one centralized workspace.",
    bullets: [
      "Secure OAuth with no password storage",
      "Auto-reconnect when access tokens expire",
      "Platform-level permission controls",
      "Multiple accounts per platform for agency workflows",
    ],
  },
  {
    num: "02",
    label: "AI Post Writer",
    reverse: true,
    visual: "post-writer",
    badge: "AI Powered · Paid Feature",
    badgeColor: "purple",
    title: "Create One Idea and Adapt It for Every Platform",
    desc: "Every social platform has its own content style, tone, and audience expectations. Postlo's AI Post Writer helps you turn one idea into platform-ready captions for Instagram, LinkedIn, TikTok, X, and more, so your content feels native wherever you publish.",
    bullets: [
      "Powered by advanced AI models",
      "Platform-specific tone and formatting",
      "Hashtag suggestions and content refinement",
      "Multiple caption variations to choose from",
      "Supports 12+ languages",
    ],
  },
  {
    num: "03",
    label: "AI Image Generator",
    reverse: false,
    visual: "image-gen",
    badge: "AI Powered · Paid Feature",
    badgeColor: "orange",
    title: "Turn a Simple Prompt into a Social-Ready Visual",
    desc: "Describe the image you want in plain language, and Postlo generates on-brand visuals for your content in seconds. Create assets for posts, campaigns, and short-form content without relying on separate design tools.",
    bullets: [
      "Powered by advanced image generation models",
      "10+ visual styles to choose from",
      "Auto-sized for different platform formats",
      "Saved directly to your Media Gallery",
      "Generate multiple options in one go",
    ],
  },
  {
    num: "04",
    label: "AI Video Generator",
    reverse: true,
    visual: "video-gen",
    badge: "AI Powered · Paid Feature",
    badgeColor: "blue",
    title: "Create Short-Form Video Content from a Simple Prompt",
    desc: "Turn your video idea into ready-to-publish content for TikTok, Reels, and YouTube Shorts. Postlo helps you generate short-form videos in the right format, with less production work and a faster path to publishing.",
    bullets: [
      "Powered by advanced AI video models",
      "9:16, 1:1, and 16:9 formats",
      "5 to 60 second video generation",
      "Auto-captioned with subtitles",
      "Saved to your gallery for instant publishing",
    ],
  },
  {
    num: "05",
    label: "Smart Scheduling",
    reverse: false,
    visual: "schedule",
    badge: "AI Powered · Creator Plan",
    badgeColor: "teal",
    title: "Schedule Content at the Best Time for Better Engagement",
    desc: "Postlo's Smart Scheduling helps you publish when your audience is most active on each platform. Plan content in advance, maintain consistency, and manage your publishing calendar more efficiently.",
    bullets: [
      "Best-time suggestions for each platform",
      "Visual drag-and-drop content calendar",
      "Bulk scheduling weeks in advance",
      "Time zone-aware scheduling across platforms",
    ],
  },
];

export const HOW_IT_WORKS_FAQS = [
  {
    question: "What AI models power the Post Writer and Image Generator?",
    answer:
      "The AI Post Writer uses GPT-4 (OpenAI) and Claude (Anthropic) depending on context. The Image Generator uses DALL·E 3 and Stable Diffusion. The Video Generator uses Runway and Sora. We continually update to the latest models as they improve.",
  },
  {
    question: "Can I edit AI-generated content before posting?",
    answer:
      "Absolutely. Every AI-generated caption, image or video can be fully edited before publishing. Think of the AI output as a high-quality starting point — you always have final control over what goes live.",
  },
  {
    question: "Where are my AI-generated images and videos stored?",
    answer:
      "All generated assets are automatically saved to your personal Media Gallery inside Postlo. You can access, reuse, or delete them at any time. Nothing is lost between sessions.",
  },
  {
    question: "Does Postlo support all content types — images, videos, reels?",
    answer:
      "Yes — Postlo supports images (JPG, PNG, GIF), videos (MP4, MOV up to 4GB), carousels/slideshows, reels, and short-form video. Each format is automatically sized to meet each platform's specifications.",
  },
  {
    question: "Is the AI Studio available on all plans?",
    answer:
      "The AI Studio (Post Writer, Image Generator, Video Generator) is available on paid plans — Creator and Agency. Starter plan users get access to the manual post composer and basic scheduling. You can upgrade anytime from your account settings.",
  },
];

// ─── Support page ────────────────────────────────────────────────────────────

export const SUPPORT_CHANNELS: { icon: LucideIcon; name: string; desc: string; meta: string; metaType: string; primary?: boolean; scrollToForm?: boolean }[] = [
  {
    icon: Ticket,
    name: "Submit a Ticket",
    desc: "Send us a detailed message and we'll get back to you with a thorough answer.",
    meta: "⚡ Under 2 hours",
    metaType: "fast",
    primary: true,
    scrollToForm: true,
  },
  {
    icon: Mail,
    name: "Email Us",
    desc: "Send a direct email for billing or account-level queries.",
    meta: "support@postlo.ai",
    metaType: "fast",
  },
  {
    icon: MessageCircle,
    name: "Discord Community",
    desc: "Join 1,200+ creators. Ask questions, share tips, get help from the community.",
    meta: "Active now",
    metaType: "medium",
  },
  {
    icon: BookOpen,
    name: "Help Center",
    desc: "Browse 120+ articles covering every feature, platform and common question.",
    meta: "Self-serve",
    metaType: "slow",
  },
];

export const SUPPORT_QUICK_LINKS = [
  { icon: "🔗", text: "How to connect Instagram" },
  { icon: "📅", text: "Setting up smart scheduling" },
  { icon: "🤖", text: "Using the AI caption optimizer" },
  { icon: "💳", text: "How billing works" },
  { icon: "🎬", text: "Uploading videos & reels" },
  { icon: "📊", text: "Understanding your analytics" },
];

export const SUPPORT_RESPONSE_TIMES = [
  { icon: "💬", channel: "Support Ticket", time: "Under 2 hrs", type: "fast" },
  { icon: "💬", channel: "Live Chat", time: "Under 5 min", type: "fast" },
  { icon: "📧", channel: "Email", time: "Under 4 hrs", type: "medium" },
  { icon: "🟣", channel: "Discord", time: "Community", type: "medium" },
  { icon: "📖", channel: "Help Center", time: "Self-serve", type: "slow" },
];

export const SUPPORT_FAQS = [
  {
    question: "Why isn't my post publishing to Instagram?",
    answer:
      "This is usually caused by an expired access token. Go to Connected Accounts in your dashboard and click Reconnect on Instagram. You may also need to ensure your Instagram account is a Business or Creator account — personal accounts have limited API access.",
  },
  {
    question: "My video failed to upload. What are the file requirements?",
    answer:
      "Postlo supports MP4 and MOV formats up to 4GB. For best results, use H.264 codec, minimum 720p resolution. If your file is valid but still failing, try a fresh upload or contact support with your ticket ID and file details.",
  },
  {
    question: "I was charged but my plan wasn't upgraded. What do I do?",
    answer:
      "This sometimes happens due to a brief payment processing delay. Wait a few minutes and refresh your account. If your plan still shows as Starter after 10 minutes, contact us via the form above with your receipt number and we'll fix it immediately.",
  },
  {
    question: "How do I cancel my subscription?",
    answer:
      "You can cancel anytime from Settings → Billing → Cancel Subscription. You'll retain full access until the end of your current billing period. No hidden fees or penalties. We'll also send you a confirmation email once cancelled.",
  },
  {
    question: "Can I request a feature that isn't in Postlo yet?",
    answer:
      'Absolutely — and we take feature requests seriously. Use the support form above and select "Feature Request" as the topic. Our product team reviews all requests weekly. Highly upvoted features are prioritized in our roadmap.',
  },
];

export const SUPPORT_TOPICS = [
  "Connecting a social account",
  "Scheduling & publishing posts",
  "Post failed / not published",
  "Billing & subscription",
  "AI content generation",
  "Analytics & reports",
  "Account & profile settings",
  "Bug report",
  "Feature request",
  "Other",
];

export const timeBadge = (type: string) => {
  if (type === "fast")
    return {
      bg: "rgba(34,212,107,0.1)",
      border: "rgba(34,212,107,0.2)",
      color: "#22D46B",
    };
  if (type === "medium")
    return {
      bg: "rgba(123,47,255,0.12)",
      border: "rgba(123,47,255,0.2)",
      color: "#B78FFF",
    };
  return {
    bg: "rgba(255,255,255,0.05)",
    border: "rgba(255,255,255,0.07)",
    color: "#9A98AA",
  };
};

// ─── Footer ──────────────────────────────────────────────────────────────────

export const FOOTER_NAV: Record<string, { label: string; href: string }[]> = {
  Product: [
    { label: "How It Works", href: "/how-it-works" },
    { label: "AI Studio", href: "/ai-image-studio" },
    { label: "Media Gallery", href: "/media-gallery" },
    { label: "Changelog", href: "#" },
  ],
  Pricing: [
    { label: "Plans", href: "/pricing" },
    { label: "For Agencies", href: "/pricing" },
    { label: "AI Add-ons", href: "/pricing" },
  ],
  Company: [
    { label: "About", href: "/" },
    { label: "Support", href: "/support" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

export const FOOTER_SOCIALS = [
  { Icon: FaXTwitter, href: "#" },
  { Icon: FaInstagram, href: "#" },
  { Icon: FaTiktok, href: "#" },
  { Icon: FaYoutube, href: "#" },
];
