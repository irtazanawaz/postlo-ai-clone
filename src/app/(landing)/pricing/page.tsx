"use client";

import { useState } from "react";
import PricingHero from "@/components/landing/pricing/PricingHero";
import PricingCards from "@/components/landing/pricing/PricingCards";
import PricingCompare from "@/components/landing/pricing/PricingCompare";
import PricingAddons from "@/components/landing/pricing/PricingAddons";
import PricingTestimonials from "@/components/landing/pricing/PricingTestimonials";
import PricingFaq from "@/components/landing/pricing/PricingFaq";
import PricingCta from "@/components/landing/pricing/PricingCta";

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <main style={{ background: "#0A0A0F", color: "#F0EEF8", fontFamily: "var(--font-sans)", overflowX: "hidden" }}>
      <PricingHero yearly={yearly} setYearly={setYearly} />
      <PricingCards yearly={yearly} />
      <PricingCompare />
      <PricingAddons />
      <PricingTestimonials />
      <PricingFaq />
      <PricingCta />
    </main>
  );
}
