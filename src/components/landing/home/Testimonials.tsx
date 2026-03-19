import { TESTIMONIALS } from "@/lib/landing-constants";
import Reveal from "@/components/landing/Reveal";

export default function Testimonials() {
  return (
    <section style={{ background: "#12121A", padding: "0px 24px 80px 24px" }}>
      <div className="max-w-6xl mx-auto">

        <Reveal>
          <div className="text-center mb-14">
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 20 }}>
              Testimonials
            </p>
            <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,62px)", lineHeight: "64px", textTransform: "uppercase", color: "#f0eef8", letterSpacing: 0 }}>
              CREATORS LOVE POSTLO
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map(({ quote, name, role, avatarBg, avatarColor }, i) => (
            <Reveal key={name} delay={i === 0 ? 0 : i === 1 ? 100 : 200}>
              <div className="step-card flex flex-col gap-5"
                style={{ background: "#1c1c28", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "22px" }}>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} style={{ color: "#ffb347", fontSize: 15 }}>★</span>
                  ))}
                </div>
                <p style={{ fontFamily: "var(--font-hero)", fontStyle: "italic", fontWeight: 500, fontSize: 15, lineHeight: "26px", color: "#f0eef8", flex: 1 }}>
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="size-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: avatarBg, color: avatarColor, fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14 }}>
                    {name.charAt(0)}
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 14, lineHeight: "18px", color: "#f0eef8" }}>
                      {name}
                    </p>
                    <p style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "rgba(255,255,255,0.8)" }}>
                      {role}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
