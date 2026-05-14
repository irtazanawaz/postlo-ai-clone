import FaqSection from "@/components/marketing/FaqSection";
import { SUPPORT_FAQS } from "@/lib/landing-constants";

export default function SupportFaq() {
  return (
    <FaqSection
      label="Common Questions"
      heading="Quick answers"
      items={SUPPORT_FAQS}
      bgDark
    />
  );
}
