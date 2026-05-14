import FaqSection from "@/components/marketing/FaqSection";
import { PRICING_FAQS } from "@/lib/landing-constants";

export default function PricingFaq() {
  return (
    <FaqSection
      label="Pricing FAQ"
      heading="Billing questions"
      items={PRICING_FAQS}
    />
  );
}
