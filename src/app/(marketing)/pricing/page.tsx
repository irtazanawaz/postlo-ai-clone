"use client";

import { useState } from "react";
import PricingHero from "@/components/marketing/pricing/PricingHero";
import PricingCards from "@/components/marketing/pricing/PricingCards";
import PricingCompare from "@/components/marketing/pricing/PricingCompare";
import PricingAddons from "@/components/marketing/pricing/PricingAddons";
import PricingTestimonials from "@/components/marketing/pricing/PricingTestimonials";
import PricingFaq from "@/components/marketing/pricing/PricingFaq";
import PricingCta from "@/components/marketing/pricing/PricingCta";

const PricingPage = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <main
      style={{
        background: "var(--color-dark)",
        color: "var(--color-off-white)",
        fontFamily: "var(--font-sans)",
        overflowX: "hidden",
      }}
    >
      <PricingHero yearly={yearly} setYearly={setYearly} />
      <PricingCards yearly={yearly} />
      <PricingCompare />
      <PricingAddons />
      <PricingTestimonials />
      <PricingFaq />
      <PricingCta />
    </main>
  );
};

export default PricingPage;
