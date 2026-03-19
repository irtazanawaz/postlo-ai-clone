import SupportHero from "@/components/landing/support/SupportHero";
import SupportStatus from "@/components/landing/support/SupportStatus";
import SupportChannels from "@/components/landing/support/SupportChannels";
import SupportContact from "@/components/landing/support/SupportContact";
import SupportFaq from "@/components/landing/support/SupportFaq";
import SupportCta from "@/components/landing/support/SupportCta";

export default function SupportPage() {
  return (
    <main style={{ background: "#0A0A0F", color: "#F0EEF8", fontFamily: "var(--font-sans)", overflowX: "hidden" }}>
      <SupportHero />
      <SupportStatus />
      <SupportChannels />
      <SupportContact />
      <SupportFaq />
      <SupportCta />
    </main>
  );
}
