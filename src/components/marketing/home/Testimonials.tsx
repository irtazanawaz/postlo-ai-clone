import { TESTIMONIALS } from "@/lib/landing-constants";
import Reveal from "@/components/marketing/Reveal";

export default function Testimonials() {
  return (
    <section className="bg-dark2 px-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-5">
              Testimonials
            </p>
            <h2
              className="text-[24px] md:text-[36px] lg:text-[52px] max-w-275 mx-auto leading-tight lg:leading-15.75"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                color: "var(--color-off-white)",
                letterSpacing: 0,
              }}
            >
              SEE WHY CREATORS CHOOSE POSTLO TO MANAGE CONTENT FASTER
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map(
            ({ quote, name, role, avatarBg, avatarColor }, i) => (
              <Reveal key={name} delay={i === 0 ? 0 : i === 1 ? 100 : 200}>
                <div className="step-card flex flex-col gap-5 bg-dark3 border border-border rounded-[20px] p-5.5">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} style={{ color: "#ffb347", fontSize: 15 }}>
                        ★
                      </span>
                    ))}
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-hero)",
                      fontStyle: "italic",
                      fontWeight: 500,
                      fontSize: 15,
                      lineHeight: "26px",
                      color: "var(--color-off-white)",
                      flex: 1,
                    }}
                  >
                    &ldquo;{quote}&rdquo;
                  </p>
                  <div
                    className="flex items-center gap-3 pt-4"
                    style={{ borderTop: "1px solid var(--color-border)" }}
                  >
                    <div
                      className="size-10 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: avatarBg,
                        color: avatarColor,
                        fontFamily: "var(--font-sans)",
                        fontWeight: 700,
                        fontSize: 14,
                      }}
                    >
                      {name.charAt(0)}
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontWeight: 600,
                          fontSize: 14,
                          lineHeight: "18px",
                          color: "var(--color-off-white)",
                        }}
                      >
                        {name}
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontWeight: 400,
                          fontSize: 12,
                          lineHeight: "16px",
                          color: "var(--color-muted2)",
                        }}
                      >
                        {role}
                      </p>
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
