import SupportHero from "@/components/marketing/support/SupportHero";
import SupportStatus from "@/components/marketing/support/SupportStatus";
import SupportChannels from "@/components/marketing/support/SupportChannels";
import SupportContact from "@/components/marketing/support/SupportContact";
import SupportFaq from "@/components/marketing/support/SupportFaq";
import SupportCta from "@/components/marketing/support/SupportCta";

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
