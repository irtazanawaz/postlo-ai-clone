"use client";

import { PRICING_PLANS } from "@/lib/landing-constants";
import {
  STARTER_FEATURES,
  CREATOR_FEATURES,
  AGENCY_FEATURES,
} from "@/lib/constants";
import Reveal from "@/components/marketing/Reveal";

interface PricingCardsProps {
  yearly: boolean;
  showAssurances?: boolean;
}

export default function PricingCards({
  yearly,
  showAssurances = true,
}: PricingCardsProps) {
  const t = yearly ? "y" : "m";

  return (
    <section className="px-6 sm:px-10 py-16 sm:py-20">
      <div className="max-w-275 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start mb-10">
          <Reveal delay={0}>
            <div className="bg-dark3 border border-border rounded-[28px] py-10 px-9 relative transition-all duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--color-primary)_25%,transparent)]">
              <p className="text-[11px] font-semibold tracking-[2px] uppercase text-muted2 mb-3.5">
                Starter
              </p>
              <div className="flex items-start gap-1 mb-2 leading-none">
                <span className="text-2xl font-extrabold mt-2.5 [font-family:var(--font-hero)]">
                  $
                </span>
                <span className="text-[64px] font-extrabold [font-family:var(--font-hero)] tracking-[-3px]">
                  {PRICING_PLANS.starter[t]}
                </span>
                <span className="text-[13px] text-muted2 mt-auto pb-1.5">
                  /mo
                </span>
              </div>
              <p className="text-xs text-muted2 mb-7">Free forever</p>
              <div className="h-px bg-border mb-7" />
              <p className="text-[13px] leading-5.25 text-muted mb-6">
                Perfect for creators just getting started who want to test the
                waters without commitment.
              </p>
              <ul className="list-none flex flex-col gap-3 mb-9">
                {STARTER_FEATURES.map(([tick, text, has], i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-muted2"
                  >
                    <span
                      className={`shrink-0 mt-0.5 ${has ? "text-green" : "text-muted"}`}
                    >
                      {tick}
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
              <a
                href="/sign-up"
                className="block w-full p-3.75 rounded-[14px] font-semibold text-sm text-center cursor-pointer bg-transparent border border-border text-off-white transition-all duration-300 no-underline hover:bg-border"
              >
                Get Started Free
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div
              className="lg:scale-[1.03] border border-primary/40 rounded-[28px] py-10 px-9 relative transition-all duration-300 hover:-translate-y-1"
              style={{
                background:
                  "linear-gradient(160deg,color-mix(in srgb,var(--color-primary) 14%,transparent) 0%,rgba(255,107,74,0.07) 100%)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-[28px]"
                style={{
                  background:
                    "linear-gradient(90deg,var(--color-primary),#FF6B4A)",
                }}
              />
              <div
                className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[11px] font-bold uppercase text-on-primary px-5 py-1.5 rounded-full whitespace-nowrap tracking-[1px]"
                style={{
                  background:
                    "linear-gradient(135deg,var(--color-primary),#FF6B4A)",
                }}
              >
                Most Popular
              </div>
              <p className="text-[11px] font-semibold tracking-[2px] uppercase text-muted2 mb-3.5">
                Creator
              </p>
              <div className="flex items-start gap-1 mb-2 leading-none">
                <span className="text-2xl font-extrabold mt-2.5 [font-family:var(--font-hero)]">
                  $
                </span>
                <span className="text-[64px] font-extrabold [font-family:var(--font-hero)] tracking-[-3px]">
                  {PRICING_PLANS.creator[t]}
                </span>
                <span className="text-[13px] text-muted2 mt-auto pb-1.5">
                  /mo
                </span>
              </div>
              <p
                className={`text-xs mb-7 ${yearly ? "text-green" : "text-muted2"}`}
              >
                {yearly ? "Billed $156/yr — save $72" : "Billed monthly"}
              </p>
              <div className="h-px bg-border mb-7" />
              <p className="text-[13px] leading-5.25 text-muted mb-6">
                For serious content creators who want to grow faster and stop
                wasting time reposting.
              </p>
              <ul className="list-none flex flex-col gap-3 mb-9">
                {CREATOR_FEATURES.map(([tick, text, has = true], i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-muted2"
                  >
                    <span
                      className={`shrink-0 mt-0.5 ${has ? "text-green" : "text-muted"}`}
                    >
                      {tick}
                    </span>
                    {text}
                    {(text === "AI caption optimizer" ||
                      text === "Smart scheduling") && (
                      <span className="text-[10px] font-bold bg-primary/15 text-primary-soft px-1.75 py-0.5 rounded-full ml-1">
                        AI
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <a
                href="/sign-up"
                className="block w-full p-3.75 rounded-[14px] font-semibold text-sm text-center cursor-pointer border-0 text-on-primary transition-all duration-300 no-underline hover:shadow-[0_12px_40px_color-mix(in_srgb,var(--color-primary)_45%,transparent)] hover:-translate-y-px"
                style={{
                  background:
                    "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))",
                }}
              >
                Start 14-Day Free Trial →
              </a>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="bg-dark3 border border-border rounded-[28px] py-10 px-9 relative transition-all duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--color-primary)_25%,transparent)]">
              <p className="text-[11px] font-semibold tracking-[2px] uppercase text-muted2 mb-3.5">
                Agency
              </p>
              <div className="flex items-start gap-1 mb-2 leading-none">
                <span className="text-2xl font-extrabold mt-2.5 [font-family:var(--font-hero)]">
                  $
                </span>
                <span className="text-[64px] font-extrabold [font-family:var(--font-hero)] tracking-[-3px]">
                  {PRICING_PLANS.agency[t]}
                </span>
                <span className="text-[13px] text-muted2 mt-auto pb-1.5">
                  /mo
                </span>
              </div>
              <p
                className={`text-xs mb-7 ${yearly ? "text-green" : "text-muted2"}`}
              >
                {yearly ? "Billed $492/yr — save $216" : "Billed monthly"}
              </p>
              <div className="h-px bg-border mb-7" />
              <p className="text-[13px] leading-5.25 text-muted mb-6">
                For agencies and power users managing multiple brands and
                clients under one roof.
              </p>
              <ul className="list-none flex flex-col gap-3 mb-9">
                {AGENCY_FEATURES.map(([tick, text], i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-muted2"
                  >
                    <span className="text-green shrink-0 mt-0.5">{tick}</span>
                    {text}
                    {text === "API access" && (
                      <span className="text-[10px] font-bold bg-primary/15 text-primary-soft px-1.75 py-0.5 rounded-full ml-1">
                        Dev
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <a
                href="/support"
                className="block w-full p-3.75 rounded-[14px] font-semibold text-sm text-center cursor-pointer bg-transparent border border-border text-off-white transition-all duration-300 no-underline hover:bg-border"
              >
                Contact Sales →
              </a>
            </div>
          </Reveal>
        </div>

        {showAssurances && (
          <Reveal delay={100}>
            <div className="flex items-center justify-center gap-10 flex-wrap p-7 bg-dark3 border border-border rounded-[18px]">
              {[
                "No credit card required to start",
                "Cancel anytime, no penalties",
                "14-day free trial on paid plans",
                "Downgrade or upgrade instantly",
              ].map((text) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 text-sm text-muted2"
                >
                  <span className="text-green">✓</span> {text}
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
