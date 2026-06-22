import type { Metadata } from "next";
import PricingClient from "@/components/marketing/pricing/PricingClient";
import JsonLd from "@/components/marketing/JsonLd";

export const metadata: Metadata = {
  title: "Pricing – Postlo AI Plans & Features",
  description:
    "Choose the right Postlo AI plan for your team. Flexible monthly and yearly pricing for AI post writing, image & video generation, social media scheduling, and multi-platform publishing.",
  alternates: {
    canonical: "https://postlo.ai/pricing",
  },
  openGraph: {
    url: "https://postlo.ai/pricing",
    title: "Pricing – Postlo AI Plans & Features",
    description:
      "Flexible monthly and yearly pricing for AI social media management. Start free — no credit card required.",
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
      name: "Pricing",
      item: "https://postlo.ai/pricing",
    },
  ],
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Postlo AI",
  description:
    "AI-powered social media management platform — write posts, generate images & videos, schedule and publish to every major social platform.",
  url: "https://postlo.ai",
  brand: {
    "@type": "Brand",
    name: "Postlo AI",
  },
  offers: [
    {
      "@type": "Offer",
      name: "Free Plan",
      price: "0",
      priceCurrency: "USD",
      priceValidUntil: "2027-01-01",
      availability: "https://schema.org/InStock",
      url: "https://postlo.ai/pricing",
    },
    {
      "@type": "Offer",
      name: "Pro Plan",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: "https://postlo.ai/pricing",
    },
  ],
};

export default function PricingPage() {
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
      <JsonLd data={productSchema} />
      <PricingClient />
    </main>
  );
}
