"use client";

import { useAuthStore } from "@/lib/stores/authStore";
import Reveal from "@/components/marketing/Reveal";

export default function HowItWorksHero() {
  const user = useAuthStore((s) => s.user);
  const ctaHref = user ? "/overview" : "/sign-in";
  return (
    <>
      <section
        className="px-6 sm:px-16 pt-32 sm:pt-40 pb-16 sm:pb-24"
        style={{
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 650,
            height: 650,
            left: -120,
            top: -150,
            background: "#7b2fff",
            opacity: 0.12,
            filter: "blur(60px)",
            borderRadius: 325,
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            right: -80,
            bottom: -100,
            background: "#ff6b4a",
            opacity: 0.11,
            filter: "blur(60px)",
            borderRadius: 250,
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "55%",
            right: "26.77%",
            top: "40%",
            bottom: "30.83%",
            background: "#2fffdc",
            opacity: 0.05,
            filter: "blur(60px)",
            borderRadius: 175,
            zIndex: 3,
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <Reveal delay={0}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "color-mix(in srgb,var(--color-primary) 12%,transparent)",
                border: "1px solid color-mix(in srgb,var(--color-primary) 25%,transparent)",
                padding: "6px 16px",
                borderRadius: 100,
                fontSize: 12,
                fontWeight: 500,
                color: "var(--color-primary-soft)",
                letterSpacing: "0.5px",
                marginBottom: 22,
              }}
            >
              <span
                className="animate-pulse"
                style={{
                  width: 6,
                  height: 6,
                  background: "var(--color-primary)",
                  borderRadius: "50%",
                  display: "inline-block",
                }}
              />
              Social Media Publishing + AI Studio — Now Available
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1
              className="text-[38px] sm:text-[50px] lg:text-[74px] max-w-275 mx-auto"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                lineHeight: 0.92,
                letterSpacing: 0,
                textTransform: "uppercase",
                color: "var(--color-off-white)",
                marginBottom: 24,
              }}
            >
              How{" "}
              <span
                style={{
                  background:
                    "linear-gradient(107.25deg, #FF6B4A 0%, #FFB347 40%, #7B2FFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Postlo
              </span>{" "}
              Works
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: 16,
                lineHeight: "27px",
                color: "var(--color-muted2)",
                maxWidth: 540,
                margin: "0 auto 48px",
              }}
            >
              From connecting your first account to creating AI-powered content
              and publishing it across all major platforms, Postlo brings your
              entire content workflow together in one seamless place.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div
              style={{
                display: "flex",
                gap: 14,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <a
                href={ctaHref}
                style={{
                  background: "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))",
                  color: "var(--color-on-primary)",
                  padding: "16px 36px",
                  borderRadius: 100,
                  fontSize: 15,
                  fontWeight: 600,
                  textDecoration: "none",
                  display: "inline-block",
                  fontFamily: "var(--font-sans)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform =
                    "translateY(-2px)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 20px 60px color-mix(in srgb,var(--color-primary) 40%,transparent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = "";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "";
                }}
              >
                Start Free Today →
              </a>
              <a
                href="#steps"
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
                See How It Works
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
