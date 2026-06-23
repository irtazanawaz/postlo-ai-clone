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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I switch plans at any time?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — you can upgrade or downgrade instantly from your account settings. Upgrades are prorated immediately. Downgrades take effect at the end of your current billing cycle so you get full value from your current plan.",
      },
    },
    {
      "@type": "Question",
      name: "What happens when I hit the 10-post limit on Starter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You'll get a notification when you're approaching your limit. Once reached, you can continue drafting posts but won't be able to publish until the next month or until you upgrade to Creator.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer refunds?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We offer a full refund within 7 days of your first paid charge if you're not satisfied. After that, we don't offer prorated refunds but you can cancel at any time and retain access until the end of your billing period.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a discount for non-profits or students?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we offer a 50% discount for verified students and registered non-profit organizations. Contact our support team with proof and we'll set it up within 24 hours.",
      },
    },
    {
      "@type": "Question",
      name: "What payment methods do you accept?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, and Apple Pay. For Agency annual plans, we also accept bank transfers. All payments are processed securely through Stripe.",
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
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={productSchema} />
      <PricingClient />
    </main>
  );
}
