import { STATS } from "@/lib/landing-constants";
import Reveal from "@/components/marketing/Reveal";

const valueStyle: React.CSSProperties = {
  fontFamily: "var(--font-hero)",
  fontWeight: 500,
  fontSize: 44,
  lineHeight: "44px",
  letterSpacing: "-2px",
  background: "linear-gradient(96.29deg,var(--color-off-white) 0%,var(--color-muted) 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-sans)",
  fontWeight: 400,
  fontSize: 12,
  lineHeight: "16px",
  letterSpacing: "0.02em",
  textTransform: "uppercase",
  color: "var(--color-off-white)",
};

export default function Stats() {
  return (
    <section className="bg-dark2 border-y border-border">
      <div className="grid grid-cols-2 lg:grid-cols-4 w-full">
        {STATS.map(({ value, label, description }, i) => (
          <Reveal key={label} delay={i === 0 ? 0 : i === 1 ? 100 : 200}>
            <div
              className={`flex flex-col items-start px-10 sm:px-16 py-6 sm:py-10 h-full ${i < STATS.length - 1 ? "lg:[border-right:1px_solid_var(--color-border)]" : ""}`}
              style={{ gap: 8 }}
            >
              <span style={valueStyle}>{value}</span>
              <span style={labelStyle}>{label}</span>
              {description && (
                <span className="text-xs leading-4.5 text-muted2 mt-0.5">
                  {description}
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
