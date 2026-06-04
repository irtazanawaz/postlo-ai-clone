"use client";

import { PRICING_TESTIMONIALS } from "@/lib/landing-constants";
import Reveal from "@/components/marketing/Reveal";

export default function PricingTestimonials() {
  return (
    <section className="px-6 sm:px-16 py-16 sm:py-20 bg-dark2">
      <div className="max-w-275 mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-3.5">
              What creators say
            </p>
            <h2
              className="text-[24px] md:text-[36px] lg:text-[52px] leading-tight lg:leading-15.75"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: 0,
                color: "var(--color-off-white)",
              }}
            >
              Worth every penny
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRICING_TESTIMONIALS.map(
            ({ text, name, handle, avatarBg, avatarColor, initial }, index) => (
              <Reveal key={name} delay={Math.min(index * 100, 200)}>
                <div
                  className="bg-dark3 border border-border rounded-[20px] p-7.5 transition-all duration-300"
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform =
                      "translateY(-3px)";
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      "color-mix(in srgb, var(--color-primary) 20%, transparent)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "";
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      "var(--color-border)";
                  }}
                >
                  <div
                    style={{
                      color: "#FFB347",
                      fontSize: 13,
                      letterSpacing: 2,
                      marginBottom: 14,
                    }}
                  >
                    ★★★★★
                  </div>
                  <p
                    className="flex items-center"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 400,
                      fontSize: 13,
                      minHeight: 84,
                      lineHeight: "21px",
                      color: "var(--color-off-white)",
                      marginBottom: 20,
                      fontStyle: "italic",
                    }}
                  >
                    {text}
                  </p>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: "50%",
                        background: avatarBg,
                        color: avatarColor,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 14,
                        fontWeight: 800,
                        fontFamily: "var(--font-hero)",
                        flexShrink: 0,
                      }}
                    >
                      {initial}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontWeight: 600,
                          fontSize: 15,
                          color: "var(--color-off-white)",
                        }}
                      >
                        {name}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontWeight: 400,
                          fontSize: 13,
                          lineHeight: "21px",
                          color: "var(--color-muted)",
                        }}
                      >
                        {handle}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
