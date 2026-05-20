"use client";

import Image from "next/image";
import { PRICING_ADDONS } from "@/lib/landing-constants";
import Reveal from "@/components/marketing/Reveal";

export default function PricingAddons() {
  return (
    <section className="px-6 sm:px-16 py-16 sm:py-20">
      <div className="max-w-275 mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-3.5">
              Add-ons
            </p>
            <h2
              className="text-[24px] md:text-[36px] lg:text-[52px] leading-tight lg:leading-15.75"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: 0,
                color: "var(--color-off-white)",
                marginBottom: 18,
              }}
            >
              Power up your plan
            </h2>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: 16,
                lineHeight: "27px",
                color: "var(--color-muted2)",
                maxWidth: 440,
                margin: "0 auto",
              }}
            >
              Extend any plan with optional add-ons. Only pay for what you need.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRICING_ADDONS.map(({ icon, name, price, desc }, index) => (
            <Reveal key={name} delay={Math.min(index * 100, 200)}>
              <div
                className="bg-dark3 border border-border rounded-[20px] p-7 transition-all duration-300"
                style={{ minHeight: 210 }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "color-mix(in srgb, var(--color-purple) 25%, transparent)";
                  (e.currentTarget as HTMLDivElement).style.transform =
                    "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "var(--color-border)";
                  (e.currentTarget as HTMLDivElement).style.transform = "";
                }}
              >
                <div style={{ marginBottom: 14 }}>
                  <Image
                    src={icon}
                    alt={name}
                    width={30}
                    height={30}
                    style={{ objectFit: "contain" }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 600,
                    fontSize: 15,
                    color: "var(--color-off-white)",
                    marginBottom: 6,
                  }}
                >
                  {name}
                </div>
                <div
                  style={{
                    color: "#FF6B4A",
                    fontFamily: "var(--font-hero)",
                    fontWeight: 800,
                    fontSize: 15,
                    marginBottom: 10,
                  }}
                >
                  {price}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 400,
                    fontSize: 13,
                    lineHeight: "21px",
                    color: "var(--color-muted2)",
                  }}
                >
                  {desc}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
