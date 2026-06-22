import { cookies } from "next/headers";
import Navbar from "@/components/marketing/Navbar";
import Footer from "@/components/marketing/Footer";

export default async function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const store = await cookies();
  const initialLoggedIn = !!store.get("auth")?.value;

  return (
    <>
      <Navbar initialLoggedIn={initialLoggedIn} />
      {children}
      <Footer />
    </>
  );
}
