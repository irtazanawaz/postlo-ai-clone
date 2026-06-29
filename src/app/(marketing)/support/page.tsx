import type { Metadata } from "next";
import SupportHero from "@/components/marketing/support/SupportHero";
import SupportStatus from "@/components/marketing/support/SupportStatus";
import SupportChannels from "@/components/marketing/support/SupportChannels";
import SupportContact from "@/components/marketing/support/SupportContact";
import SupportFaq from "@/components/marketing/support/SupportFaq";
import SupportCta from "@/components/marketing/support/SupportCta";
import JsonLd from "@/components/marketing/JsonLd";

export const metadata: Metadata = {
  title: "Support & Help Center – Postlo AI",
  description:
    "Get help with Postlo AI. Browse our FAQ, check system status, or submit a support ticket. Our team is here to help you succeed with AI social media management.",
  alternates: {
    canonical: "https://postlo.ai/support",
  },
  openGraph: {
    url: "https://postlo.ai/support",
    title: "Support & Help Center – Postlo AI",
    description:
      "Get help with Postlo AI. Browse our FAQ, check system status, or submit a support ticket.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why isn't my post publishing to Instagram?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "This is usually caused by an expired access token. Go to Connected Accounts in your dashboard and click Reconnect on Instagram. You may also need to ensure your Instagram account is a Business or Creator account — personal accounts have limited API access.",
      },
    },
    {
      "@type": "Question",
      name: "My video failed to upload. What are the file requirements?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Postlo supports MP4 and MOV formats up to 4GB. For best results, use H.264 codec, minimum 720p resolution. If your file is valid but still failing, try a fresh upload or contact support with your ticket ID and file details.",
      },
    },
    {
      "@type": "Question",
      name: "I was charged but my plan wasn't upgraded. What do I do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "This sometimes happens due to a brief payment processing delay. Wait a few minutes and refresh your account. If your plan still shows as Starter after 10 minutes, contact us via the form above with your receipt number and we'll fix it immediately.",
      },
    },
    {
      "@type": "Question",
      name: "How do I cancel my subscription?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can cancel anytime from Settings → Billing → Cancel Subscription. You'll retain full access until the end of your current billing period. No hidden fees or penalties. We'll also send you a confirmation email once cancelled.",
      },
    },
    {
      "@type": "Question",
      name: "Can I request a feature that isn't in Postlo yet?",
      acceptedAnswer: {
        "@type": "Answer",
        text: 'Absolutely — and we take feature requests seriously. Use the support form above and select "Feature Request" as the topic. Our product team reviews all requests weekly. Highly upvoted features are prioritized in our roadmap.',
      },
    },
  ],
};

const SupportPage = () => {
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
      <SupportHero />
      <SupportStatus />
      <SupportChannels />
      <SupportContact />
      <SupportFaq />
      <SupportCta />
    </main>
  );
};

export default SupportPage;
