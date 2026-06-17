"use client";

import Link from "next/link";
import ThemeLogo from "@/components/ui/ThemeLogo";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/landing-constants";
import { useAuthStore } from "@/lib/stores/authStore";
import ThemeToggle from "../ui/ThemeToggle";
import Reveal from "./Reveal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const isReady = useAuthStore((s) => s.isReady);

  const ctaHref = user ? "/overview" : "/sign-in";
  const ctaLabel = isReady ? (user ? "Go to Dashboard" : "Start Free →") : "Start Free →";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-[10px]"
      style={{
        background: scrolled ? "var(--navbar-bg-scrolled)" : "var(--navbar-bg-idle)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div className="max-w-450 mx-auto px-6 md:px-10 lg:px-15 h-16.75 flex items-center justify-between">
        <Link href="/" className="shrink-0">
          <ThemeLogo
            alt="Postlo.ai"
            height={31}
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map(({ label, href }) =>
            href.startsWith("/") ? (
              <Link
                key={href}
                href={href}
                className={cn(
                  "text-[14px] font-medium whitespace-nowrap transition-colors hover:text-off-white cursor-pointer",
                  pathname === href ? "text-off-white" : "text-muted2",
                )}
              >
                {label}
              </Link>
            ) : (
              <a
                key={href}
                href={href}
                className="text-[14px] font-medium whitespace-nowrap transition-colors text-muted2 hover:text-off-white cursor-pointer"
              >
                {label}
              </a>
            ),
          )}
          <Link
            href="/support"
            className={cn(
              "text-[14px] font-medium whitespace-nowrap transition-colors hover:text-off-white cursor-pointer",
              pathname === "/support" ? "text-off-white" : "text-muted2",
            )}
          >
            Support
          </Link>
          <Reveal>
            <Link
              href={ctaHref}
              className={cn(
                "btn-primary-glow inline-flex items-center justify-center min-w-38 px-5.5 py-2.5 rounded-full text-white text-[13px] font-semibold whitespace-nowrap transition-opacity duration-200 hover:opacity-90 active:scale-95 cursor-pointer",
                !isReady && "opacity-0 pointer-events-none",
              )}
              style={{ background: "var(--color-primary)" }}
            >
              {ctaLabel}
            </Link>
          </Reveal>
          <ThemeToggle />
        </nav>

        <button
          className="md:hidden p-1 cursor-pointer transition-colors hover:text-off-white"
          style={{ color: "var(--color-muted2)" }}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300",
          mobileOpen ? "max-h-80" : "max-h-0",
        )}
        style={{
          background: "var(--color-dark2)",
          borderTop: "1px solid var(--color-border)",
        }}
      >
        <div className="px-6 py-5 flex flex-col items-center gap-4">
          {NAV_LINKS.map(({ label, href }) =>
            href.startsWith("/") ? (
              <Link
                key={href}
                href={href}
                onClick={closeMobile}
                className={cn(
                  "text-[15px] font-medium py-1 transition-colors hover:text-off-white cursor-pointer text-center w-full",
                  pathname === href ? "text-off-white" : "text-muted2",
                )}
              >
                {label}
              </Link>
            ) : (
              <a
                key={href}
                href={href}
                onClick={closeMobile}
                className="text-[15px] font-medium py-1 transition-colors text-muted2 hover:text-off-white cursor-pointer text-center w-full"
              >
                {label}
              </a>
            ),
          )}
          <Link
            href="/support"
            onClick={closeMobile}
            className={cn(
              "text-[15px] font-medium py-1 transition-colors hover:text-off-white cursor-pointer text-center w-full",
              pathname === "/support" ? "text-off-white" : "text-muted2",
            )}
          >
            Support
          </Link>
          <Link
            href={ctaHref}
            onClick={closeMobile}
            className={cn(
              "inline-flex items-center justify-center min-w-38 px-5.5 py-2.5 rounded-full text-white text-[13px] font-semibold mt-1 cursor-pointer transition-opacity duration-200",
              !isReady && "opacity-0 pointer-events-none",
            )}
            style={{ background: "var(--color-primary)" }}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}
