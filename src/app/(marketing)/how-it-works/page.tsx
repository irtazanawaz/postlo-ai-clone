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
