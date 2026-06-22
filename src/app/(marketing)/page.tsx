import type { Metadata } from "next";
import {
  Hero,
  Stats,
  Features,
  Testimonials,
  AIStudio,
  HowItWorks,
  CTA,
} from "@/components/marketing";
import JsonLd from "@/components/marketing/JsonLd";

export const metadata: Metadata = {
  title: "Postlo AI – AI Social Media Scheduler & Content Creator",
  description:
    "Write AI posts, generate images & videos, then schedule and publish to every platform in one click. The all-in-one AI social media tool for creators and teams.",
  alternates: {
    canonical: "https://postlo.ai",
  },
  openGraph: {
    url: "https://postlo.ai",
    title: "Postlo AI – AI Social Media Scheduler & Content Creator",
    description:
      "Write AI posts, generate images & videos, then schedule and publish to every platform in one click.",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://postlo.ai/#organization",
  name: "Postlo AI",
  url: "https://postlo.ai",
  logo: {
    "@type": "ImageObject",
    url: "https://postlo.ai/images/Logo.png",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "support@postlo.ai",
    contactType: "customer support",
    availableLanguage: "English",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://postlo.ai/#website",
  name: "Postlo AI",
  url: "https://postlo.ai",
  publisher: { "@id": "https://postlo.ai/#organization" },
  potentialAction: {
    "@type": "SearchAction",
    target: "https://postlo.ai/support?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://postlo.ai/#software",
  name: "Postlo AI",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Social Media Management",
  operatingSystem: "Web",
  description:
    "AI-powered social media management platform. Write posts, generate images & videos with AI, then publish to Instagram, TikTok, LinkedIn, YouTube, and more — all in one place.",
  url: "https://postlo.ai",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: "0",
    url: "https://postlo.ai/pricing",
  },
  featureList: [
    "AI post writer",
    "AI image generation",
    "AI video generation",
    "Social media scheduler",
    "Multi-platform publishing",
    "Media gallery",
    "Content calendar",
  ],
  publisher: { "@id": "https://postlo.ai/#organization" },
};

const Home = () => {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={softwareSchema} />
      <Hero />
      <Stats />
      <Features />
      <AIStudio />
      <HowItWorks />
      <Testimonials />
      <CTA />
    </>
  );
};

export default Home;
