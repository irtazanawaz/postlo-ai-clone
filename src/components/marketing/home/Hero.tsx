"use client";

import Link from "next/link";
import { HERO_PLATFORMS } from "@/lib/landing-constants";
import Reveal from "@/components/marketing/Reveal";
import { useAuth } from "@clerk/nextjs";

export default function Hero() {
  const { isSignedIn } = useAuth();
  const ctaHref = isSignedIn ? "/overview" : "/sign-in";

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--color-dark)", paddingTop: 174, paddingBottom: 0 }}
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

      <Reveal>
        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 text-center">
          <div
            className="inline-flex items-center gap-2 rounded-full mb-6"
            style={{
              padding: "7px 18px",
              background: "color-mix(in srgb,var(--color-primary) 12%,transparent)",
              border: "1px solid color-mix(in srgb,var(--color-primary) 28%,transparent)",
              borderRadius: 100,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                background: "var(--color-primary)",
                borderRadius: 3,
                flexShrink: 0,
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 500,
                fontSize: 12,
                lineHeight: "16px",
                letterSpacing: "0.5px",
                color: "var(--color-primary-soft)",
              }}
            >
              Now with AI Studio — Write, Generate &amp; Post
            </span>
          </div>

          <h1
            className="text-[38px] max-w-275 mx-auto sm:text-[50px] lg:text-[74px]"
            style={{
              fontFamily: "var(--font-hero)",
              fontWeight: 500,
              lineHeight: 0.99,
              letterSpacing: 0,
              textTransform: "uppercase",
              textAlign: "center",
              marginBottom: 28,
            }}
          >
            <span style={{ display: "block", color: "var(--color-off-white)" }}>
              CREATE CONTENT FASTER.
            </span>
            <span
              style={{
                display: "block",
                background:
                  "linear-gradient(99.02deg,#FF6B4A 0%,#FFB347 50%,#7B2FFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              GENERATE WITH AI.
            </span>
            <span
              style={{
                display: "block",
                background: "linear-gradient(99.18deg,#7B2FFF 0%,#2FFFDC 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              PUBLISH EVERYWHERE.
            </span>
          </h1>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: 19,
              lineHeight: "32px",
              color: "var(--color-muted2)",
              textAlign: "center",
              maxWidth: 700,
              margin: "0 auto 40px",
            }}
          >
            Postlo is an all-in-one AI content creation and social media
            publishing platform for creators, personal brands, and teams.{" "}
            <span style={{ color: "var(--color-off-white)" }}>
              Write captions, generate images and videos
            </span>
            , and publish across multiple social media platforms with one click.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{ marginBottom: 40 }}
          >
            <Link
              href={ctaHref}
              className="btn-primary-glow text-white font-semibold transition-all hover:-translate-y-0.5 w-full sm:w-auto text-center"
              style={{
                background: "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))",
                padding: "15px 36px",
                borderRadius: 100,
                fontSize: 15,
              }}
            >
              Start Free — See How It Works
            </Link>
          </div>
        </div>
      </Reveal>

      <div
        className="relative z-10 w-full mt-10"
        style={{
          background: "var(--color-dark2)",
          borderTop: "1px solid var(--color-border)",
        }}
      >
        <Reveal>
          <div className="flex flex-col items-center gap-4 px-4 sm:px-16 py-7">
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 600,
                fontSize: 13,
                lineHeight: "18px",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
                color: "#c4a0ff",
                textAlign: "center",
                background:
                  "linear-gradient(99.02deg,#FF6B4A 0%,#FFB347 50%,#7B2FFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Publish Content Across All Social Platforms
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 400,
                fontSize: 13,
                lineHeight: "20px",
                color: "var(--color-off-white)90",
                textAlign: "center",
                maxWidth: 560,
              }}
            >
              Instagram, TikTok, X, Facebook, LinkedIn, YouTube, and Pinterest —
              all connected in one streamlined workflow.
            </p>
            <div className="flex flex-row flex-wrap justify-center items-center gap-x-3 gap-y-3">
              {HERO_PLATFORMS.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="platform-badge flex flex-row items-center cursor-pointer"
                  style={{
                    padding: "8px 18px",
                    gap: 8,
                    background: "var(--color-dark3)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 100,
                  }}
                >
                  <Icon size={14} color="var(--color-off-white)" />
                  <span
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 500,
                      fontSize: 13,
                      lineHeight: "17px",
                      color: "var(--color-off-white)",
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
