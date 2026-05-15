import HowItWorksHero from "@/components/marketing/how-it-works/HowItWorksHero";
import HowItWorksTimeline from "@/components/marketing/how-it-works/HowItWorksTimeline";
import HowItWorksFeatures from "@/components/marketing/how-it-works/HowItWorksFeatures";
import HowItWorksFaq from "@/components/marketing/how-it-works/HowItWorksFaq";
import HowItWorksCta from "@/components/marketing/how-it-works/HowItWorksCta";

const HowItWorksPage = () => {
  return (
    <main
      style={{
        background: "var(--color-dark)",
        color: "var(--color-off-white)",
        fontFamily: "var(--font-sans)",
        overflowX: "hidden",
      }}
    >
      <HowItWorksHero />
      <HowItWorksTimeline />
      <HowItWorksFeatures />
      <HowItWorksFaq />
      <HowItWorksCta />
    </main>
  );
};

export default HowItWorksPage;
