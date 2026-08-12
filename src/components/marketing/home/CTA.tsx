"use client";

import Link from "next/link";
import Reveal from "@/components/marketing/Reveal";
import { useAuthStore } from "@/lib/stores/authStore";

export default function CTA() {
  const user = useAuthStore((s) => s.user);
  const ctaHref = user ? "/overview" : "/sign-in";
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "var(--color-dark)", padding: "80px 24px" }}
    >
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          background: "#7B2FFF",
          opacity: 0.1,
          filter: "blur(60px)",
          borderRadius: 400,
          pointerEvents: "none",
        }}
      />

      <Reveal>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: 11,
              lineHeight: "14px",
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color: "#ff6b4a",
              marginBottom: 24,
            }}
          >
            Get Started with Postlo
          </p>
          <Reveal>
            <h2
              className="text-[24px] md:text-[36px] lg:text-[52px] leading-tight lg:leading-15"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                color: "var(--color-off-white)",
                letterSpacing: 0,
                marginBottom: 24,
              }}
            >
              WRITE SMARTER. <br />
              CREATE FASTER. <br /> PUBLISH EVERYWHERE.
            </h2>
          </Reveal>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: 17,
              lineHeight: "27px",
              color: "var(--color-muted2)",
              maxWidth: 480,
              margin: "0 auto 44px",
            }}
          >
            Join 2,400+ creators using Postlo to simplify content creation,
            generate visuals and videos with AI, and publish across multiple
            platforms from one place. Start for free with no credit card
            required.
          </p>
          <Reveal>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={ctaHref}
                className="btn-primary-glow text-on-primary font-semibold w-full sm:w-auto text-center"
                style={{
                  background: "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))",
                  padding: "15px 36px",
                  borderRadius: 100,
                  fontFamily: "var(--font-sans)",
                  fontSize: 15,
                }}
              >
                Start for Free →
              </Link>
              <a
                href="/pricing"
                style={{
                  background: "transparent",
                  color: "var(--color-off-white)",
                  padding: "16px 36px",
                  borderRadius: 100,
                  fontSize: 15,
                  fontWeight: 500,
                  textDecoration: "none",
                  border: "1px solid var(--color-border)",
                  display: "inline-block",
                  fontFamily: "var(--font-sans)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor =
                    "var(--color-border2)";
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "var(--color-border)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor =
                    "var(--color-border)";
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "transparent";
                }}
              >
                View Pricing
              </a>
            </div>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
