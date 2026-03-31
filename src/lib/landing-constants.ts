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
  { icon: "/icons/✍️.png", label: "AI Post Writer", desc: "Generate captions for any platform", border: "rgba(255,107,74,0.35)", bg: "rgba(255,107,74,0.06)" },
  { icon: "/icons/🎨.png", label: "AI Image Gen",   desc: "Create stunning visuals instantly",  border: "rgba(123,47,255,0.35)", bg: "rgba(123,47,255,0.06)" },
  { icon: "/icons/🎬.png", label: "AI Video Gen",   desc: "Turn prompts into short videos",     border: "rgba(59,139,255,0.35)", bg: "rgba(59,139,255,0.06)" },
];

export const NAV_LINKS = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing",      href: "/pricing"      },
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
  { icon: "/icons/🚀.png",    badge: FEATURE_BADGES.all,    title: "One-Click Publishing", description: "Write once, publish to all 7 platforms simultaneously. No more logging in and out of every app." },
  { icon: "/icons/✍️.png",           badge: FEATURE_BADGES.ai,     title: "AI Post Writer",        description: "Describe your idea and AI generates platform-optimised captions — Instagram, LinkedIn, TikTok tone-adapted automatically." },
  { icon: "/icons/🎨.png",           badge: FEATURE_BADGES.ai,     title: "AI Image Generator",    description: "Generate on-brand visuals from a text prompt. Choose styles, save to gallery and use directly in any post." },
  { icon: "/icons/🎬.png",           badge: FEATURE_BADGES.ai,     title: "AI Video Generator",    description: "Describe your video, pick style and duration — Postlo generates it ready for Reels, TikTok or Shorts." },
  { icon: "/icons/🖼️.png",           badge: FEATURE_BADGES.all,    title: "Media Gallery",         description: "A personal library for all your AI-generated and uploaded images & videos. Organise, reuse and post directly." },
  { icon: "/icons/📅.png",           badge: FEATURE_BADGES.agency, title: "Smart Scheduling",      description: "AI picks the optimal posting time per platform based on when your specific audience is most active." },
  { icon: "/icons/🤖.png",           badge: FEATURE_BADGES.ai,     title: "Caption Optimizer",     description: "Your caption auto-adapts tone, length and hashtags per platform so every post feels native and organic." },
  { icon: "/icons/📊.png",           badge: FEATURE_BADGES.agency, title: "Unified Analytics",     description: "All your cross-platform performance in one clean dashboard — likes, reach, saves and engagement at a glance." },
  { icon: "/icons/🔗.png",           badge: FEATURE_BADGES.all,    title: "7 Platforms",           description: "Instagram, TikTok, Twitter/X, Facebook, LinkedIn, YouTube, Pinterest — more being added every month." },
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
    badgeText:   "+ Powered by GPT-4 & Claude",
    badge:       { bg: "linear-gradient(97.62deg,rgba(123,47,255,0.18) 0%,rgba(255,107,74,0.1) 100%)", border: "rgba(123,47,255,0.28)", color: "#C4A0FF" },
    title:       "YOUR IDEA → SCROLL-STOPPING CAPTION",
    description: "Just describe what you want to say. Postlo's AI writes platform-native captions — the right tone for Instagram, the right format for LinkedIn, the right hook for TikTok.",
    bullets:     ["Platform-specific tone & formatting", "Auto hashtag research & insertion", "Multiple caption variants to choose from", "Edit & refine with follow-up prompts", "Supports 12+ languages"],
  },
  {
    number:      "02",
    label:       "AI Image Generator",
    badgeText:   "+ Powered by DALL-E & Stable Diffusion",
    badge:       { bg: "linear-gradient(96.11deg,rgba(255,107,74,0.18) 0%,rgba(255,179,71,0.1) 100%)", border: "rgba(255,107,74,0.28)", color: "#FFAA90" },
    title:       "TYPE A PROMPT. GET A POST-READY IMAGE.",
    description: "Generate on-brand visuals in seconds. Choose from styles like photorealistic, cinematic, illustration and more. All images save directly to your Media Gallery.",
    bullets:     ["10+ visual styles to choose from", "Auto-sized for each platform format", "Saved permanently to your gallery", "Use directly in posts without downloading", "Batch generate multiple options at once"],
  },
  {
    number:      "03",
    label:       "AI Video Generator",
    badgeText:   "+ Powered by Sora & Runway",
    badge:       { bg: "linear-gradient(97.89deg,rgba(59,139,255,0.18) 0%,rgba(123,47,255,0.1) 100%)", border: "rgba(59,139,255,0.28)", color: "#90BCFF" },
    title:       "FROM PROMPT TO VIRAL VIDEO — IN MINUTES.",
    description: "Describe your video idea, pick a style and duration, and Postlo generates it. Perfect for Reels, TikToks and Shorts — zero editing skills needed.",
    bullets:     ["Supports 5–60 second videos", "9:16, 1:1 and 16:9 formats", "Multiple visual styles (cinematic, anime, minimal)", "Auto-captioned with subtitles", "Saved to gallery, post instantly"],
  },
];

// ─── Pricing page ────────────────────────────────────────────────────────────

export const PRICING_PLANS = {
  starter: { m: 0,  y: 0  },
  creator: { m: 19, y: 13 },
  agency:  { m: 59, y: 41 },
};

export const PRICING_ADDONS = [
  { icon: "/icons/👤.png", name: "Extra Team Member",   price: "+$9 / month",       desc: "Add a collaborator to your Creator account. Full posting access with role-based permissions." },
  { icon: "/icons/🏷️.png", name: "Extra Brand Account", price: "+$12 / month",      desc: "Manage an additional brand with its own connected platforms, calendar and analytics." },
  { icon: "/icons/🤖.png", name: "AI Credits Top-Up",   price: "+$5 / 500 credits", desc: "Need more AI caption rewrites or hashtag batches? Top up your AI credits anytime." },
];

export const PRICING_TESTIMONIALS = [
  { stars: 5, text: "\"The Creator plan pays for itself in the first week. I used to pay a VA $200/month just to repost my content. Postlo does it for $19.\"", name: "Raza M.",   handle: "Travel Creator · 220K followers",   avatarBg: "rgba(123,47,255,0.2)", avatarColor: "#B78FFF", initial: "R" },
  { stars: 5, text: "\"We manage 6 clients on the Agency plan. The white-label reports alone make it worth the upgrade — clients love getting professional analytics.\"", name: "Nina T.",   handle: "Social Media Agency · 12 clients",  avatarBg: "rgba(255,107,74,0.2)", avatarColor: "#FFAA90", initial: "N" },
  { stars: 5, text: "\"Started on free, upgraded to Creator within the first month. The AI caption optimizer alone is worth it — my LinkedIn engagement tripled.\"",    name: "Kamil A.", handle: "Tech Creator · 45K followers",       avatarBg: "rgba(34,212,107,0.15)", avatarColor: "#7AFFB8", initial: "K" },
];

export const PRICING_FAQS = [
  { question: "Can I switch plans at any time?",                         answer: "Yes — you can upgrade or downgrade instantly from your account settings. Upgrades are prorated immediately. Downgrades take effect at the end of your current billing cycle so you get full value from your current plan." },
  { question: "What happens when I hit the 10-post limit on Starter?",   answer: "You'll get a notification when you're approaching your limit. Once reached, you can continue drafting posts but won't be able to publish until the next month or until you upgrade to Creator." },
  { question: "Do you offer refunds?",                                   answer: "We offer a full refund within 7 days of your first paid charge if you're not satisfied. After that, we don't offer prorated refunds but you can cancel at any time and retain access until the end of your billing period." },
  { question: "Is there a discount for non-profits or students?",        answer: "Yes — we offer a 50% discount for verified students and registered non-profit organizations. Contact our support team with proof and we'll set it up within 24 hours." },
  { question: "What payment methods do you accept?",                     answer: "We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, and Apple Pay. For Agency annual plans, we also accept bank transfers. All payments are processed securely through Stripe." },
];

export const PRICING_COMPARE_ROWS: { section?: string; feature?: string; starter?: string | boolean; creator?: string | boolean; agency?: string | boolean }[] = [
  { section: "Publishing" },
  { feature: "Platforms connected",              starter: "3",   creator: "7",         agency: "7"         },
  { feature: "Posts per month",                  starter: "10",  creator: "Unlimited", agency: "Unlimited" },
  { feature: "Image posts",                      starter: true,  creator: true,        agency: true        },
  { feature: "Video & Reels",                    starter: false, creator: true,        agency: true        },
  { feature: "Carousel posts",                   starter: false, creator: true,        agency: true        },
  { section: "AI Features" },
  { feature: "AI caption optimizer",             starter: false, creator: true,        agency: true        },
  { feature: "Smart hashtag suggestions",        starter: false, creator: true,        agency: true        },
  { feature: "Best time scheduling AI",          starter: false, creator: true,        agency: true        },
  { feature: "Content performance AI",           starter: false, creator: true,        agency: true        },
  { section: "Analytics" },
  { feature: "Basic analytics",                  starter: true,  creator: true,        agency: true        },
  { feature: "Advanced cross-platform analytics",starter: false, creator: true,        agency: true        },
  { feature: "PDF / CSV export",                 starter: false, creator: true,        agency: true        },
  { feature: "White-label reports",              starter: false, creator: false,       agency: true        },
  { section: "Team & Collaboration" },
  { feature: "Team members",                     starter: "1",   creator: "1",         agency: "5"         },
  { feature: "Brand accounts",                   starter: "1",   creator: "1",         agency: "10"        },
  { feature: "Client approval workflows",        starter: false, creator: false,       agency: true        },
  { feature: "API access",                       starter: false, creator: false,       agency: true        },
  { section: "Support" },
  { feature: "Community support",                starter: true,  creator: true,        agency: true        },
  { feature: "Email support",                    starter: false, creator: true,        agency: true        },
  { feature: "Priority 24hr support",            starter: false, creator: false,       agency: true        },
  { feature: "Dedicated account manager",        starter: false, creator: false,       agency: true        },
];

// ─── How It Works page ───────────────────────────────────────────────────────

export const HOW_IT_WORKS_TIMELINE_STEPS = [
  {
    icon: "/icons/🔗.png", num: "Step 01", title: "Connect your accounts",
    desc: "Link all your social profiles in under 2 minutes via secure OAuth. Postlo never stores your passwords. Connect Instagram, TikTok, LinkedIn, Twitter/X, Facebook, YouTube and Pinterest.",
    tags: [
      { label: "📸 Instagram",    type: "purple" },
      { label: "🎵 TikTok",       type: "purple" },
      { label: "𝕏 Twitter/X",    type: "purple" },
      { label: "💼 LinkedIn",     type: "purple" },
      { label: "🔒 OAuth Secure", type: "green"  },
    ],
  },
  {
    icon: "/icons/✍️.png", num: "Step 02", title: "Write — or let AI write for you",
    desc: "Use Postlo's composer to write your caption manually, or activate the AI Post Writer. Just describe your idea in plain language and AI generates platform-optimised captions for every channel — tailored tone, hashtags included.",
    tags: [
      { label: "✏️ Manual Compose",   type: "purple" },
      { label: "✦ AI Post Writer",    type: "coral"  },
      { label: "💬 Caption Optimizer", type: "coral"  },
      { label: "🏷️ Auto Hashtags",    type: "purple" },
    ],
  },
  {
    icon: "/icons/🎨.png", num: "Step 03", title: "Generate visuals with AI Studio",
    desc: "Head to AI Studio to generate stunning images or short videos from a text prompt. Choose your style, format and platform. All generated assets save to your personal Media Gallery instantly.",
    tags: [
      { label: "🖼️ AI Image Gen",  type: "coral"  },
      { label: "🎬 AI Video Gen",  type: "coral"  },
      { label: "🗂️ Media Gallery", type: "purple" },
      { label: "🎨 10+ Styles",    type: "purple" },
    ],
  },
  {
    icon: "/icons/📅.png", num: "Step 04", title: "Schedule at the perfect moment",
    desc: "Post immediately or use Smart Schedule — AI analyses your audience's activity patterns and automatically chooses the optimal posting window per platform to maximise reach and engagement.",
    tags: [
      { label: "⚡ Post Now",            type: "green" },
      { label: "📅 Smart Schedule",      type: "coral" },
      { label: "🌍 Per-Platform Timing", type: "purple" },
    ],
  },
  {
    icon: "/icons/📊.png", num: "Step 05", title: "Track everything in one place",
    desc: "After publishing, Postlo tracks performance across every platform in your unified analytics dashboard. See reach, engagement, follower growth and best-performing content — all in one view.",
    tags: [
      { label: "📈 Unified Analytics", type: "purple" },
      { label: "📊 Growth Tracking",   type: "green"  },
      { label: "📄 PDF Export",        type: "purple" },
    ],
  },
];

export const HOW_IT_WORKS_FEATURES = [
  {
    num: "01", label: "Connect", reverse: false, visual: "platforms",
    badge: "All Plans · Free", badgeColor: "green",
    title: "All your platforms, one dashboard",
    desc: "Stop juggling five different apps. Connect every account with secure OAuth — no passwords stored, full connection health monitoring in real time.",
    bullets: ["Secure OAuth — no password storage", "Auto-reconnect when tokens expire", "Per-platform permission control", "Multiple accounts per platform (Agency)"],
  },
  {
    num: "02", label: "AI Post Writer", reverse: true, visual: "post-writer",
    badge: "AI Powered · Paid Feature", badgeColor: "purple",
    title: "Write once, speak every platform's language",
    desc: "Each platform has its own tone, limits and culture. Postlo's AI rewrites your caption for each — Instagram stays visual, LinkedIn stays professional, TikTok stays punchy.",
    bullets: ["Powered by GPT-4 and Claude", "Platform-specific tone & formatting", "Trending hashtag research & insertion", "Multiple variants to pick from", "Supports 12+ languages"],
  },
  {
    num: "03", label: "AI Image Generator", reverse: false, visual: "image-gen",
    badge: "AI Powered · Paid Feature", badgeColor: "orange",
    title: "Type a prompt. Get a post-ready image.",
    desc: "Describe a visual in plain language and Postlo's AI image generator creates stunning, platform-optimised visuals in seconds — no designer, no stock photos needed.",
    bullets: ["Powered by DALL-E & Stable Diffusion", "10+ visual styles to choose from", "Auto-sized per platform format", "Saved directly to Media Gallery", "Batch generate multiple options at once"],
  },
  {
    num: "04", label: "AI Video Generator", reverse: true, visual: "video-gen",
    badge: "AI Powered · Paid Feature", badgeColor: "blue",
    title: "From prompt to viral video — in minutes.",
    desc: "Describe your video concept and let AI produce short-form content ready to post on TikTok, Reels and YouTube Shorts — motion, pacing and format handled automatically.",
    bullets: ["Powered by Sora & Runway", "9:16, 1:1 and 16:9 formats", "5–60 second video generation", "Auto-captioned with subtitles", "Saved to gallery, post instantly"],
  },
  {
    num: "05", label: "Smart Scheduling", reverse: false, visual: "schedule",
    badge: "AI Powered · Creator Plan", badgeColor: "teal",
    title: "Post at the perfect moment, every time",
    desc: "Postlo's Smart Schedule analyzes your audience's activity patterns and automatically posts when they're most likely to engage — separately for each platform.",
    bullets: ["Per-platform optimal time detection", "Visual drag-and-drop calendar", "Bulk schedule weeks in advance", "Timezone-aware per platform"],
  },
];

export const HOW_IT_WORKS_FAQS = [
  { question: "What AI models power the Post Writer and Image Generator?",             answer: "The AI Post Writer uses GPT-4 (OpenAI) and Claude (Anthropic) depending on context. The Image Generator uses DALL·E 3 and Stable Diffusion. The Video Generator uses Runway and Sora. We continually update to the latest models as they improve." },
  { question: "Can I edit AI-generated content before posting?",                       answer: "Absolutely. Every AI-generated caption, image or video can be fully edited before publishing. Think of the AI output as a high-quality starting point — you always have final control over what goes live." },
  { question: "Where are my AI-generated images and videos stored?",                   answer: "All generated assets are automatically saved to your personal Media Gallery inside Postlo. You can access, reuse, or delete them at any time. Nothing is lost between sessions." },
  { question: "Does Postlo support all content types — images, videos, reels?",        answer: "Yes — Postlo supports images (JPG, PNG, GIF), videos (MP4, MOV up to 4GB), carousels/slideshows, reels, and short-form video. Each format is automatically sized to meet each platform's specifications." },
  { question: "Is the AI Studio available on all plans?",                              answer: "The AI Studio (Post Writer, Image Generator, Video Generator) is available on paid plans — Creator and Agency. Starter plan users get access to the manual post composer and basic scheduling. You can upgrade anytime from your account settings." },
];

// ─── Support page ────────────────────────────────────────────────────────────

export const SUPPORT_CHANNELS = [
  { icon: "/icons/Ticket icon.png",  name: "Submit a Ticket",  desc: "Send us a detailed message and we'll get back to you with a thorough answer.", meta: "⚡ Under 2 hours", metaType: "fast",   primary: true, scrollToForm: true },
  { icon: "/icons/Email icon.png",   name: "Email Us",          desc: "Send a direct email for billing or account-level queries.",                   meta: "support@postlo.ai", metaType: "fast"            },
  { icon: "/icons/Discord icon.png", name: "Discord Community", desc: "Join 1,200+ creators. Ask questions, share tips, get help from the community.", meta: "Active now",      metaType: "medium"          },
  { icon: "/icons/Helpicon.png",     name: "Help Center",       desc: "Browse 120+ articles covering every feature, platform and common question.",  meta: "Self-serve",        metaType: "slow"            },
];

export const SUPPORT_QUICK_LINKS = [
  { icon: "🔗", text: "How to connect Instagram"        },
  { icon: "📅", text: "Setting up smart scheduling"     },
  { icon: "🤖", text: "Using the AI caption optimizer"  },
  { icon: "💳", text: "How billing works"               },
  { icon: "🎬", text: "Uploading videos & reels"        },
  { icon: "📊", text: "Understanding your analytics"    },
];

export const SUPPORT_RESPONSE_TIMES = [
  { icon: "💬", channel: "Support Ticket", time: "Under 2 hrs",  type: "fast"   },
  { icon: "💬", channel: "Live Chat",       time: "Under 5 min",  type: "fast"   },
  { icon: "📧", channel: "Email",           time: "Under 4 hrs",  type: "medium" },
  { icon: "🟣", channel: "Discord",         time: "Community",    type: "medium" },
  { icon: "📖", channel: "Help Center",     time: "Self-serve",   type: "slow"   },
];

export const SUPPORT_FAQS = [
  { question: "Why isn't my post publishing to Instagram?",          answer: "This is usually caused by an expired access token. Go to Connected Accounts in your dashboard and click Reconnect on Instagram. You may also need to ensure your Instagram account is a Business or Creator account — personal accounts have limited API access." },
  { question: "My video failed to upload. What are the file requirements?", answer: "Postlo supports MP4 and MOV formats up to 4GB. For best results, use H.264 codec, minimum 720p resolution. If your file is valid but still failing, try a fresh upload or contact support with your ticket ID and file details." },
  { question: "I was charged but my plan wasn't upgraded. What do I do?",   answer: "This sometimes happens due to a brief payment processing delay. Wait a few minutes and refresh your account. If your plan still shows as Starter after 10 minutes, contact us via the form above with your receipt number and we'll fix it immediately." },
  { question: "How do I cancel my subscription?",                    answer: "You can cancel anytime from Settings → Billing → Cancel Subscription. You'll retain full access until the end of your current billing period. No hidden fees or penalties. We'll also send you a confirmation email once cancelled." },
  { question: "Can I request a feature that isn't in Postlo yet?",   answer: "Absolutely — and we take feature requests seriously. Use the support form above and select \"Feature Request\" as the topic. Our product team reviews all requests weekly. Highly upvoted features are prioritized in our roadmap." },
];

export const SUPPORT_TOPICS = [
  "🔗 Connecting a social account",
  "📅 Scheduling & publishing issues",
  "💳 Billing & subscriptions",
  "🤖 AI features",
  "📊 Analytics & reporting",
  "🔒 Account & security",
  "🐛 Bug report",
  "💡 Feature request",
  "Other",
];

export const timeBadge = (type: string) => {
  if (type === "fast")   return { bg: "rgba(34,212,107,0.1)",  border: "rgba(34,212,107,0.2)",  color: "#22D46B" };
  if (type === "medium") return { bg: "rgba(123,47,255,0.12)", border: "rgba(123,47,255,0.2)",  color: "#B78FFF" };
  return                        { bg: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.07)", color: "#9A98AA" };
};

// ─── Footer ──────────────────────────────────────────────────────────────────

export const FOOTER_NAV: Record<string, { label: string; href: string }[]> = {
  Product: [
    { label: "How It Works",  href: "/how-it-works" },
    { label: "AI Studio",     href: "/ai-image-studio"     },
    { label: "Media Gallery", href: "/ai-media-gallery"   },
    { label: "Changelog",     href: "#"             },
  ],
  Pricing: [
    { label: "Plans",        href: "/pricing" },
    { label: "For Agencies", href: "/pricing" },
    { label: "AI Add-ons",   href: "/pricing" },
  ],
  Company: [
    { label: "About",   href: "#"        },
    { label: "Support", href: "/support" },
    { label: "Privacy", href: "#"        },
    { label: "Terms",   href: "#"        },
  ],
};

export const FOOTER_SOCIALS = [
  { Icon: FaXTwitter,  href: "#" },
  { Icon: FaInstagram, href: "#" },
  { Icon: FaTiktok,    href: "#" },
  { Icon: FaYoutube,   href: "#" },
];
