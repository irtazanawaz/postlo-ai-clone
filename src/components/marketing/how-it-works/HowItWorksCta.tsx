"use client";

import { useAuthStore } from "@/lib/stores/authStore";
import Reveal from "@/components/marketing/Reveal";

export default function HowItWorksCta() {
  const user = useAuthStore((s) => s.user);
  const ctaHref = user ? "/overview" : "/sign-in";
  return (
    <section className="px-6 sm:px-16 py-20 sm:py-28 text-center relative overflow-hidden">
      <div className="absolute w-175 h-175 bg-primary rounded-full blur-[60px] opacity-[0.1] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <Reveal>
        <div className="relative z-10 max-w-165 mx-auto">
          <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-3.5">
            Ready to start?
          </p>
          <Reveal>
            <h2
              className="text-[24px] md:text-[36px] lg:text-[52px] leading-tight lg:leading-15.75"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: 0,
                color: "var(--color-off-white)",
                marginBottom: 22,
              }}
            >
              Create. <br />
              Generate Post. <br />
              everywhere.
            </h2>
          </Reveal>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: 16,
              lineHeight: "27px",
              color: "var(--color-muted2)",
              marginBottom: 44,
            }}
          >
            Join 2,400+ creators who post smarter with Postlo.ai. Free to start,
            no credit card needed.
          </p>
          <Reveal>
            <div className="flex gap-3.5 justify-center flex-wrap">
              <a
                href={ctaHref}
                className="inline-block py-4 px-9 rounded-full text-[15px] font-semibold text-on-primary no-underline transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))",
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
                Start Free →
              </a>
              <a
                href="/pricing"
                className="inline-block py-4 px-9 rounded-full text-[15px] font-medium text-off-white no-underline border border-border bg-transparent transition-all duration-300"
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
