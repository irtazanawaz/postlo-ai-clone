import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import CustomToaster from "@/components/ui/CustomToaster";
import { ClerkProvider } from "@clerk/nextjs";
import CustomCursor from "@/components/marketing/CustomCursor";
import Providers from "./providers";
import "./globals.css";

const dmSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});
const afacad = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-hero",
});

export const metadata: Metadata = {
  title: { default: "Postlo AI", template: "%s | Postlo AI" },
  description:
    "Write posts, generate images & videos with AI, then publish to every platform — in one place.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${dmSans.variable} ${afacad.variable} antialiased`}
          suppressHydrationWarning
        >
          <CustomCursor />
          <Providers>{children}</Providers>
          <CustomToaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
