import { Navbar, Hero, Stats, Features, Testimonials, Footer } from "@/components/landing";
import CustomCursor from "@/components/landing/CustomCursor";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      {/* AIStudio coming */}
      {/* HowItWorks coming  */}
      <Testimonials />
      {/* CTA coming */}
      <Footer />
    </>
  );
}
