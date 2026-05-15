import { FEATURES } from "@/lib/landing-constants";
import Reveal from "@/components/marketing/Reveal";

export default function Features() {
  return (
    <section id="features" className="bg-dark2 px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-5">
              Everything You Need to Create and Publish Content in One Place
            </p>
            <h2
              className="text-[24px] md:text-[36px] lg:text-[52px] leading-tight lg:leading-15.75"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                color: "var(--color-off-white)",
                letterSpacing: 0,
                marginBottom: 20,
              }}
            >
              CREATE FASTER. <br /> PUBLISH SMARTER. <br /> GROW WITH LESS
              EFFORT.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: 16,
                lineHeight: "27px",
                color: "var(--color-muted2)",
                maxWidth: 600,
                margin: "0 auto",
              }}
            >
              From AI-generated captions to cross-platform scheduling and
              analytics, Postlo gives creators and marketing teams the tools to
              streamline content production and manage multiple social media
              campaigns more efficiently.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon, badge, title, description }, i) => (
            <Reveal
              key={title}
              delay={i % 3 === 0 ? 0 : i % 3 === 1 ? 100 : 200}
            >
              <div
                className={`feat-card flex flex-col gap-5 group transition-all duration-200 ${i % 3 !== 2 ? "lg:[border-right:1px_solid_var(--color-border)]" : ""}`}
                style={{
                  padding: "38px 34px",
                  borderBottom:
                    i < 6 ? "1px solid var(--color-border)" : "none",
                }}
              >
                <div
                  className="feat-icon size-12 flex items-center justify-center transition-all duration-200"
                  style={{ borderRadius: 12 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={icon} alt={title} width={20} height={20} />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <h3
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 600,
                      fontSize: 15,
                      color: "var(--color-off-white)",
                    }}
                  >
                    {title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 400,
                      minHeight: 65,
                      fontSize: 13,
                      lineHeight: "21px",
                      color: "var(--color-muted)",
                    }}
                  >
                    {description}
                  </p>
                </div>
                <span
                  className="self-start text-[11px] font-medium px-2.5 py-1 rounded-full"
                  style={{
                    background: badge.bg,
                    border: `1px solid ${badge.border}`,
                    color: badge.color,
                  }}
                >
                  {badge.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
