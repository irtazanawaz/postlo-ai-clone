import { FEATURES } from "@/lib/landing-constants";
import Reveal from "@/components/landing/Reveal";

export default function Features() {
  return (
    <section id="features" style={{ background: "#12121A", padding: "80px 24px" }}>
      <div className="max-w-6xl mx-auto">

        <Reveal>
          <div className="text-center mb-16">
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 20 }}>
              Everything You Need
            </p>
            <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,60px)", lineHeight: "63px", textTransform: "uppercase", color: "#f0eef8", letterSpacing: 0, marginBottom: 20 }}>
              POST SMARTER. CREATE FASTER.
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 16, lineHeight: "27px", color: "#9a98aa", maxWidth: 460, margin: "0 auto" }}>
              From AI-generated content to cross-platform publishing —{" "}
              Postlo is your complete creator toolkit.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, badge, title, description }, i) => (
            <Reveal key={title} delay={i % 3 === 0 ? 0 : i % 3 === 1 ? 100 : 200}>
              <div
                className="feat-card flex flex-col gap-5 group transition-all duration-200"
                style={{
                  padding: "38px 34px",
                  borderRight:  (i % 3 !== 2) ? "1px solid rgba(255,255,255,0.07)" : "none",
                  borderBottom: (i < 6)       ? "1px solid rgba(255,255,255,0.07)" : "none",
                }}>
                <div className="feat-icon size-12 flex items-center justify-center transition-all duration-200" style={{ borderRadius: 12 }}>
                  <Icon size={20} color="#fff" />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 15, color: "#f0eef8" }}>
                    {title}
                  </h3>
                  <p style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, lineHeight: "21px", color: "#6b6880" }}>
                    {description}
                  </p>
                </div>
                <span className="self-start text-[11px] font-medium px-2.5 py-1 rounded-full"
                  style={{ background: badge.bg, border: `1px solid ${badge.border}`, color: badge.color }}>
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
