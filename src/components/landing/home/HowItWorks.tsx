import { HOW_IT_WORKS_STEPS } from "@/lib/landing-constants";
import Reveal from "@/components/landing/Reveal";

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ background: "#12121A", padding: "80px 24px" }}>
      <div className="max-w-5xl mx-auto">

        <Reveal>
          <div className="text-center mb-14">
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 20 }}>
              Workflow
            </p>
            <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,62px)", lineHeight: "64px", textTransform: "uppercase", color: "#f0eef8", letterSpacing: 0 }}>
              FROM IDEA TO EVERYWHERE
              <br />
              IN 3 STEPS
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 22 }}>
          {HOW_IT_WORKS_STEPS.map(({ number, title, description }, i) => (
            <Reveal key={number} delay={i === 0 ? 0 : i === 1 ? 100 : 200}>
              <div className="step-card flex flex-col items-center text-center"
                style={{ background: "#1c1c28", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "36px 28px", gap: 16 }}>
                <div className="step-badge flex items-center justify-center"
                  style={{ width: 46, height: 46, background: "#232330", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 23, flexShrink: 0 }}>
                  <span style={{ fontFamily: "var(--font-hero)", fontWeight: 700, fontSize: 20, lineHeight: "27px", color: "#f0eef8" }}>
                    {number}
                  </span>
                </div>
                <h3 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: 20, lineHeight: "27px", color: "#f0eef8" }}>
                  {title}
                </h3>
                <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 13, lineHeight: "22px", color: "#9a98aa" }}>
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
