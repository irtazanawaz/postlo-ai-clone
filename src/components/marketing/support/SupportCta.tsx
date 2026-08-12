"use client";

import Reveal from "@/components/marketing/Reveal";

export default function SupportCta() {
  function scrollToForm() {
    document
      .getElementById("contact-form")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="px-6 sm:px-16 py-20 sm:py-28 text-center relative overflow-hidden">
      <div className="absolute w-175 h-175 bg-primary rounded-full blur-[60px] opacity-[0.1] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <Reveal>
        <div className="relative z-10 max-w-165 mx-auto">
          <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-3.5">
            Still need help?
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
              We respond <br /> to every <br /> message.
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
            Our support team is real humans who care about making your
            experience great. No bots, no scripts.
          </p>
          <Reveal>
            <div className="flex gap-3.5 justify-center flex-wrap">
              <a
                onClick={scrollToForm}
                href="#contact-form"
                className="inline-block py-4 px-9 rounded-full text-[15px] font-semibold text-on-primary no-underline cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 12px 40px color-mix(in srgb,var(--color-primary) 45%,transparent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "";
                }}
              >
                Send a Message →
              </a>
              <a
                href="/pricing"
                className="inline-block py-4 px-9 rounded-full text-[15px] font-medium text-off-white no-underline border border-border bg-transparent transition-all duration-300 hover:-translate-y-0.5 hover:bg-(--hover-subtle) hover:border-border2"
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
