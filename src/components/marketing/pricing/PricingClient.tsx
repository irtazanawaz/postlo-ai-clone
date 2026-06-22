"use client";

import { useState } from "react";
import PricingHero from "@/components/marketing/pricing/PricingHero";
import PricingCards from "@/components/marketing/pricing/PricingCards";
import PricingCompare from "@/components/marketing/pricing/PricingCompare";
import PricingAddons from "@/components/marketing/pricing/PricingAddons";
import PricingTestimonials from "@/components/marketing/pricing/PricingTestimonials";
import PricingFaq from "@/components/marketing/pricing/PricingFaq";
import PricingCta from "@/components/marketing/pricing/PricingCta";

export default function PricingClient() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <PricingHero yearly={yearly} setYearly={setYearly} />
      <PricingCards yearly={yearly} />
      <PricingCompare />
      <PricingAddons />
      <PricingTestimonials />
      <PricingFaq />
      <PricingCta />
    </>
  );
}
