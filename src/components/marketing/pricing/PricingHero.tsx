"use client";

import Reveal from "@/components/marketing/Reveal";
import Toggle from "@/components/ui/Toggle";

interface PricingHeroProps {
  yearly: boolean;
  setYearly: (v: boolean | ((prev: boolean) => boolean)) => void;
}

export default function PricingHero({ yearly, setYearly }: PricingHeroProps) {
  return (
    <section
      className="px-6 sm:px-16 pt-32 sm:pt-40 pb-16 sm:pb-24"
      style={{ textAlign: "center", position: "relative", overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          width: 650,
          height: 650,
          left: -120,
          top: -150,
          background: "var(--color-primary)",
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
        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "color-mix(in srgb, var(--color-primary) 12%, transparent)",
              border: "1px solid color-mix(in srgb, var(--color-primary) 25%, transparent)",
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
              style={{
                width: 6,
                height: 6,
                background: "var(--color-primary)",
                borderRadius: "50%",
                display: "inline-block",
              }}
            />
            Simple pricing. No surprises.
          </div>

          <h1
            className="text-[38px] sm:text-[50px] lg:text-[74px]"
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
            Plans that{" "}
            <span
              style={{
                background:
                  "linear-gradient(107.25deg, #FF6B4A 0%, #FFB347 40%, #7B2FFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              grow
            </span>
            <br />
            with you
          </h1>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: 16,
              lineHeight: "27px",
              color: "var(--color-muted2)",
              maxWidth: 500,
              margin: "0 auto 48px",
            }}
          >
            Start free and upgrade when you need to. Every plan includes a
            14-day free trial. Cancel anytime.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              marginBottom: 56,
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: yearly ? "var(--color-muted)" : "var(--color-off-white)",
                transition: "color 0.2s",
              }}
            >
              Monthly
            </span>
            <Toggle
              checked={yearly}
              onChange={setYearly}
              width={52}
              height={28}
            />
            <span
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: yearly ? "var(--color-off-white)" : "var(--color-muted)",
                transition: "color 0.2s",
              }}
            >
              Yearly
            </span>
            <span
              style={{
                background: "rgba(34,212,107,0.12)",
                border: "1px solid rgba(34,212,107,0.25)",
                color: "#22D46B",
                fontSize: 11,
                fontWeight: 600,
                padding: "3px 10px",
                borderRadius: 100,
              }}
            >
              Save 30%
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
