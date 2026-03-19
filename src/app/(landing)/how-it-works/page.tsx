import HowItWorksHero from "@/components/landing/how-it-works/HowItWorksHero";
import HowItWorksTimeline from "@/components/landing/how-it-works/HowItWorksTimeline";
import HowItWorksFeatures from "@/components/landing/how-it-works/HowItWorksFeatures";
import HowItWorksFaq from "@/components/landing/how-it-works/HowItWorksFaq";
import HowItWorksCta from "@/components/landing/how-it-works/HowItWorksCta";

export default function HowItWorksPage() {
  return (
    <main style={{ background: "#0A0A0F", color: "#F0EEF8", fontFamily: "var(--font-sans)", overflowX: "hidden" }}>
      <HowItWorksHero />
      <HowItWorksTimeline />
      <HowItWorksFeatures />
      <HowItWorksFaq />
      <HowItWorksCta />
    </main>
  );
}
