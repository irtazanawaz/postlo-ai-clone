import type { Metadata } from "next";
import HowItWorksHero from "@/components/marketing/how-it-works/HowItWorksHero";
import HowItWorksTimeline from "@/components/marketing/how-it-works/HowItWorksTimeline";
import HowItWorksFeatures from "@/components/marketing/how-it-works/HowItWorksFeatures";
import HowItWorksFaq from "@/components/marketing/how-it-works/HowItWorksFaq";
import HowItWorksCta from "@/components/marketing/how-it-works/HowItWorksCta";
import JsonLd from "@/components/marketing/JsonLd";

export const metadata: Metadata = {
  title: "How It Works – Postlo AI Social Media Automation",
  description:
    "See how Postlo AI simplifies social media in 3 simple steps: create AI-powered content, schedule posts, and publish automatically to every platform. Start free today.",
  alternates: {
    canonical: "https://postlo.ai/how-it-works",
  },
  openGraph: {
    url: "https://postlo.ai/how-it-works",
    title: "How It Works – Postlo AI Social Media Automation",
    description:
      "See how Postlo AI simplifies social media in 3 simple steps: create AI content, schedule posts, and publish automatically to every platform.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What AI models power the Post Writer and Image Generator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The AI Post Writer uses GPT-4 (OpenAI) and Claude (Anthropic) depending on context. The Image Generator uses DALL·E 3 and Stable Diffusion. The Video Generator uses Runway and Sora. We continually update to the latest models as they improve.",
      },
    },
    {
      "@type": "Question",
      name: "Can I edit AI-generated content before posting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Every AI-generated caption, image or video can be fully edited before publishing. Think of the AI output as a high-quality starting point — you always have final control over what goes live.",
      },
    },
    {
      "@type": "Question",
      name: "Where are my AI-generated images and videos stored?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "All generated assets are automatically saved to your personal Media Gallery inside Postlo. You can access, reuse, or delete them at any time. Nothing is lost between sessions.",
      },
    },
    {
      "@type": "Question",
      name: "Does Postlo support all content types — images, videos, reels?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — Postlo supports images (JPG, PNG, GIF), videos (MP4, MOV up to 4GB), carousels/slideshows, reels, and short-form video. Each format is automatically sized to meet each platform's specifications.",
      },
    },
    {
      "@type": "Question",
      name: "Is the AI Studio available on all plans?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The AI Studio (Post Writer, Image Generator, Video Generator) is available on paid plans — Creator and Agency. Starter plan users get access to the manual post composer and basic scheduling. You can upgrade anytime from your account settings.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://postlo.ai",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "How It Works",
      item: "https://postlo.ai/how-it-works",
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://postlo.ai/how-it-works",
  url: "https://postlo.ai/how-it-works",
  name: "How It Works – Postlo AI",
  description:
    "Step-by-step guide to how Postlo AI's social media automation platform works — from AI content creation to multi-platform publishing.",
  isPartOf: { "@id": "https://postlo.ai/#website" },
  publisher: { "@id": "https://postlo.ai/#organization" },
};

const HowItWorksPage = () => {
  return (
    <main
      style={{
        background: "var(--color-dark)",
        color: "var(--color-off-white)",
        fontFamily: "var(--font-sans)",
        overflowX: "hidden",
      }}
    >
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={webPageSchema} />
      <HowItWorksHero />
      <HowItWorksTimeline />
      <HowItWorksFeatures />
      <HowItWorksFaq />
      <HowItWorksCta />
    </main>
  );
};

export default HowItWorksPage;
