import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { ClerkProvider } from "@clerk/nextjs";
import CustomCursor from "@/components/marketing/CustomCursor";
import Providers from "./providers";
import "./globals.css";

const dmSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const afacad = Plus_Jakarta_Sans({ subsets: ["latin"], weight: "500", variable: "--font-hero" });

export const metadata: Metadata = {
  title: { default: "Postlo AI", template: "%s | Postlo AI" },
  description: "Write posts, generate images & videos with AI, then publish to every platform — in one place.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${dmSans.variable} ${afacad.variable} antialiased`} suppressHydrationWarning>
          <CustomCursor />
          <Providers>{children}</Providers>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#1c1c28",
                color: "#f0eef8",
                padding: "0.75rem 1rem",
                marginTop: "-0.5rem",
                border: "1px solid rgba(123,47,255,0.3)",
                borderRadius: "0.75rem",
                fontSize: "0.875rem",
              },
              success: { iconTheme: { primary: "#7b2fff", secondary: "#fff" } },
              error: { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
            }}
          />
        </body>
      </html>
    </ClerkProvider>
  );
}
