import FaqSection from "@/components/marketing/FaqSection";
import { HOW_IT_WORKS_FAQS } from "@/lib/landing-constants";

export default function HowItWorksFaq() {
  return (
    <FaqSection
      label="FAQ"
      heading={
        <>
          Questions <br /> answered
        </>
      }
      items={HOW_IT_WORKS_FAQS}
      bgDark
    />
  );
}
