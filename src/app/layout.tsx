import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import CustomToaster from "@/components/ui/CustomToaster";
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
  metadataBase: new URL("https://postlo.ai"),
  title: {
    default: "Postlo AI – AI Social Media Scheduler & Content Creator",
    template: "%s | Postlo AI",
  },
  description:
    "Write posts, generate images & videos with AI, then publish to every platform — in one place. The all-in-one AI social media management tool for creators and teams.",
  keywords: [
    "AI social media scheduler",
    "AI post writer",
    "social media management",
    "AI content creation",
    "schedule social media posts",
    "AI image generator",
    "social media automation",
    "AI video generator",
    "social media publishing tool",
  ],
  authors: [{ name: "Postlo AI", url: "https://postlo.ai" }],
  creator: "Postlo AI",
  publisher: "Postlo AI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://postlo.ai",
    siteName: "Postlo AI",
    title: "Postlo AI – AI Social Media Scheduler & Content Creator",
    description:
      "Write posts, generate images & videos with AI, then publish to every platform — in one place.",
    images: [
      {
        url: "/images/Logo.png",
        width: 1200,
        height: 630,
        alt: "Postlo AI – AI Social Media Management Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Postlo AI – AI Social Media Scheduler & Content Creator",
    description:
      "Write posts, generate images & videos with AI, then publish to every platform — in one place.",
    images: ["/images/Logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} ${afacad.variable} antialiased`}
        suppressHydrationWarning
      >
        <CustomCursor />
        <Providers>{children}</Providers>
        <CustomToaster />
      </body>
      <GoogleAnalytics gaId="G-Q9ZCNJ4T1E" />
    </html>
  );
}
