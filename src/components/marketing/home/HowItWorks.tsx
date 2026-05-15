import { HOW_IT_WORKS_STEPS } from "@/lib/landing-constants";
import Reveal from "@/components/marketing/Reveal";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-dark2 px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-5">
              How It Works
            </p>
            <h2
              className="text-[24px] md:text-[36px] lg:text-[52px] leading-tight lg:leading-15.75"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                color: "var(--color-off-white)",
                letterSpacing: 0,
              }}
            >
              FROM CONTENT IDEA TO MULTI-PLATFORM PUBLISHING
              <br />
              IN 3 STEPS
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5.5">
          {HOW_IT_WORKS_STEPS.map(({ number, title, description }, i) => (
            <Reveal key={number} delay={i === 0 ? 0 : i === 1 ? 100 : 200}>
              <div className="step-card flex flex-col items-center text-center bg-dark3 border border-border rounded-[20px] py-9 px-7 gap-4">
                <div className="step-badge flex items-center justify-center size-11.5 bg-dark4 border border-border rounded-full shrink-0">
                  <span
                    style={{
                      fontFamily: "var(--font-hero)",
                      fontWeight: 700,
                      fontSize: 20,
                      lineHeight: "27px",
                      color: "var(--color-off-white)",
                    }}
                  >
                    {number}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-hero)",
                    fontWeight: 500,
                    fontSize: 20,
                    lineHeight: "27px",
                    color: "var(--color-off-white)",
                    minHeight: 52,
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 300,
                    fontSize: 13,
                    lineHeight: "22px",
                    color: "var(--color-muted2)",
                  }}
                >
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
