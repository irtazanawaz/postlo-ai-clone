"use client";

import Link from "next/link";
import ThemeLogo from "@/components/ui/ThemeLogo";
import { useEffect, useState } from "react";

export default function NotFound() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-6 py-5"
      style={{
        background: "var(--color-dark)",
        color: "var(--color-off-white)",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          left: -100,
          top: -150,
          background: "var(--color-primary)",
          opacity: 0.1,
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400,
          height: 400,
          right: -80,
          bottom: -100,
          background: "#FF6B4A",
          opacity: 0.09,
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"
        style={{
          width: 300,
          height: 300,
          background: "#2FFFDC",
          opacity: 0.04,
          filter: "blur(60px)",
        }}
      />

      <div
        className="relative z-10 max-w-[560px]"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(36px)",
          transition:
            "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div className="mb-12 flex justify-center">
          <Link href="/" className="inline-flex">
            <ThemeLogo
              alt="Postlo.ai"
              height={27}
              className="opacity-85"
            />
          </Link>
        </div>

        <div
          className="inline-flex items-center gap-2 rounded-full px-[18px] py-1.5 mb-8"
          style={{
            background: "rgba(123,47,255,0.12)",
            border: "1px solid rgba(123,47,255,0.25)",
          }}
        >
          <span
            className="inline-block rounded-full size-[7px]"
            style={{ background: "var(--color-primary)" }}
          />
          <span
            className="text-[11px] font-semibold uppercase tracking-[2px]"
            style={{ color: "#9B6FFF" }}
          >
            404 — Page Not Found
          </span>
        </div>

        <h1
          className="font-medium uppercase leading-none mb-2"
          style={{
            fontFamily: "var(--font-hero)",
            fontSize: "clamp(3rem,10vw,96px)",
            letterSpacing: "-2px",
            background: "linear-gradient(135deg, var(--color-off-white) 40%, var(--color-primary))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Oops.
        </h1>

        <p
          className="font-medium uppercase mb-5"
          style={{
            fontFamily: "var(--font-hero)",
            fontSize: "clamp(1.1rem,3vw,22px)",
            letterSpacing: "1px",
            color: "var(--color-muted2)",
          }}
        >
          This page doesn&apos;t exist
        </p>

        <p
          className="text-[15px] leading-[26px] mx-auto max-w-[400px] mb-12"
          style={{ color: "var(--color-muted)" }}
        >
          Looks like you wandered off the feed. Head back home and keep
          creating.
        </p>

        <div className="flex flex-wrap gap-3.5 justify-center">
          <Link
            href="/"
            className="inline-block px-8 py-3.5 rounded-full text-[14px] font-semibold tracking-[0.3px] text-on-primary"
            style={{ background: "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))" }}
          >
            ← Back to Home
          </Link>
          <Link
            href="/overview"
            className="inline-block px-8 py-3.5 rounded-full text-[14px] font-medium"
            style={{
              color: "var(--color-off-white)",
              border: "1px solid var(--color-border)",
            }}
          >
            Go to Dashboard
          </Link>
        </div>

        <p className="mt-16 text-[12px]" style={{ color: "var(--color-muted)" }}>
          © {new Date().getFullYear()} Postlo.ai — All rights reserved
        </p>
      </div>
    </div>
  );
}
