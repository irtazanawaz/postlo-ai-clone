"use client";

import { PRICING_PLANS } from "@/lib/landing-constants";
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
            <div
              className="bg-dark3 border border-border rounded-[28px] py-10 px-9 relative transition-all duration-300"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-4px)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "color-mix(in srgb, var(--color-primary) 25%, transparent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "var(--color-border)";
              }}
            >
              <p className="text-[11px] font-semibold tracking-[2px] uppercase text-muted2 mb-3.5">
                Starter
              </p>
              <div className="flex items-start gap-1 mb-2 leading-none">
                <span
                  className="text-2xl font-extrabold mt-2.5"
                  style={{ fontFamily: "var(--font-hero)" }}
                >
                  $
                </span>
                <span
                  className="text-[64px] font-extrabold"
                  style={{ fontFamily: "var(--font-hero)", letterSpacing: -3 }}
                >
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
                {[
                  ["✓", "3 platforms connected", true],
                  ["✓", "10 posts per month", true],
                  ["✓", "Image & text posts", true],
                  ["✓", "Basic analytics", true],
                  ["✓", "Post preview", true],
                  ["—", "AI caption optimizer", false],
                  ["—", "Video & reel support", false],
                  ["—", "Smart scheduling", false],
                  ["—", "Analytics export", false],
                ].map(([tick, text, has], i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-muted2"
                  >
                    <span
                      className="shrink-0 mt-0.5"
                      style={{ color: has ? "#22D46B" : "var(--color-muted)" }}
                    >
                      {tick as string}
                    </span>
                    {text as string}
                  </li>
                ))}
              </ul>
              <a
                href="/sign-up"
                className="block w-full p-3.75 rounded-[14px] font-semibold text-sm text-center cursor-pointer bg-transparent border border-border text-off-white transition-all duration-300 no-underline"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "var(--color-border)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "transparent";
                }}
              >
                Get Started Free
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div
              className="lg:scale-[1.03] border border-primary/40 rounded-[28px] py-10 px-9 relative transition-all duration-300"
              style={{
                background:
                  "linear-gradient(160deg,color-mix(in srgb,var(--color-primary) 14%,transparent) 0%,rgba(255,107,74,0.07) 100%)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "";
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-[28px]"
                style={{ background: "linear-gradient(90deg,var(--color-primary),#FF6B4A)" }}
              />
              <div
                className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[11px] font-bold uppercase text-white px-5 py-1.5 rounded-full whitespace-nowrap"
                style={{
                  background: "linear-gradient(135deg,var(--color-primary),#FF6B4A)",
                  letterSpacing: 1,
                }}
              >
                Most Popular
              </div>
              <p className="text-[11px] font-semibold tracking-[2px] uppercase text-muted2 mb-3.5">
                Creator
              </p>
              <div className="flex items-start gap-1 mb-2 leading-none">
                <span
                  className="text-2xl font-extrabold mt-2.5"
                  style={{ fontFamily: "var(--font-hero)" }}
                >
                  $
                </span>
                <span
                  className="text-[64px] font-extrabold"
                  style={{ fontFamily: "var(--font-hero)", letterSpacing: -3 }}
                >
                  {PRICING_PLANS.creator[t]}
                </span>
                <span className="text-[13px] text-muted2 mt-auto pb-1.5">
                  /mo
                </span>
              </div>
              <p
                className="text-xs mb-7"
                style={{ color: yearly ? "#22D46B" : "var(--color-muted2)" }}
              >
                {yearly ? "Billed $156/yr — save $72" : "Billed monthly"}
              </p>
              <div className="h-px bg-border mb-7" />
              <p className="text-[13px] leading-5.25 text-muted mb-6">
                For serious content creators who want to grow faster and stop
                wasting time reposting.
              </p>
              <ul className="list-none flex flex-col gap-3 mb-9">
                {[
                  ["✓", "All 7 platforms connected"],
                  ["✓", "Unlimited posts"],
                  ["✓", "Image, video, reels, carousels"],
                  ["✓", "Advanced analytics"],
                  ["✓", "AI caption optimizer"],
                  ["✓", "Smart scheduling"],
                  ["✓", "Best time suggestions"],
                  ["✓", "Analytics PDF export"],
                  ["—", "Team members", false],
                ].map(([tick, text, has = true], i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-muted2"
                  >
                    <span
                      className="shrink-0 mt-0.5"
                      style={{ color: has ? "#22D46B" : "var(--color-muted)" }}
                    >
                      {tick as string}
                    </span>
                    {text as string}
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
                className="block w-full p-3.75 rounded-[14px] font-semibold text-sm text-center cursor-pointer border-0 text-white transition-all duration-300 no-underline"
                style={{
                  background: "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 12px 40px color-mix(in srgb, var(--color-primary) 45%, transparent)";
                  (e.currentTarget as HTMLAnchorElement).style.transform =
                    "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "";
                }}
              >
                Start 14-Day Free Trial →
              </a>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div
              className="bg-dark3 border border-border rounded-[28px] py-10 px-9 relative transition-all duration-300"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-4px)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "color-mix(in srgb, var(--color-primary) 25%, transparent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "var(--color-border)";
              }}
            >
              <p className="text-[11px] font-semibold tracking-[2px] uppercase text-muted2 mb-3.5">
                Agency
              </p>
              <div className="flex items-start gap-1 mb-2 leading-none">
                <span
                  className="text-2xl font-extrabold mt-2.5"
                  style={{ fontFamily: "var(--font-hero)" }}
                >
                  $
                </span>
                <span
                  className="text-[64px] font-extrabold"
                  style={{ fontFamily: "var(--font-hero)", letterSpacing: -3 }}
                >
                  {PRICING_PLANS.agency[t]}
                </span>
                <span className="text-[13px] text-muted2 mt-auto pb-1.5">
                  /mo
                </span>
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: yearly ? "#22D46B" : "var(--color-muted2)",
                  marginBottom: 28,
                }}
              >
                {yearly ? "Billed $492/yr — save $216" : "Billed monthly"}
              </p>
              <div className="h-px bg-border mb-7" />
              <p className="text-[13px] leading-5.25 text-muted mb-6">
                For agencies and power users managing multiple brands and
                clients under one roof.
              </p>
              <ul className="list-none flex flex-col gap-3 mb-9">
                {[
                  ["✓", "Everything in Creator"],
                  ["✓", "5 team members"],
                  ["✓", "10 brand accounts"],
                  ["✓", "White-label PDF reports"],
                  ["✓", "Client approval workflows"],
                  ["✓", "Priority support (24hr)"],
                  ["✓", "API access"],
                  ["✓", "Custom integrations"],
                  ["✓", "Dedicated account manager"],
                ].map(([tick, text], i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-muted2"
                  >
                    <span className="text-green shrink-0 mt-0.5">
                      {tick as string}
                    </span>
                    {text as string}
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
                className="block w-full p-3.75 rounded-[14px] font-semibold text-sm text-center cursor-pointer bg-transparent border border-border text-off-white transition-all duration-300 no-underline"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "var(--color-border)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "transparent";
                }}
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
