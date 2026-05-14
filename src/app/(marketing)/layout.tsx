import Navbar from "@/components/marketing/Navbar";
import Footer from "@/components/marketing/Footer";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
