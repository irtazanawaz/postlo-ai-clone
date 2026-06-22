import type { Metadata } from "next";
import SupportHero from "@/components/marketing/support/SupportHero";
import SupportStatus from "@/components/marketing/support/SupportStatus";
import SupportChannels from "@/components/marketing/support/SupportChannels";
import SupportContact from "@/components/marketing/support/SupportContact";
import SupportFaq from "@/components/marketing/support/SupportFaq";
import SupportCta from "@/components/marketing/support/SupportCta";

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
