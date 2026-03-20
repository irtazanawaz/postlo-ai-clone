import Reveal from "@/components/landing/Reveal";

export default function SupportHero() {
  return (
    <>
      <style>{`@keyframes pulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.5; transform:scale(1.3); } }`}</style>
      <section className="px-6 sm:px-16 pt-32 sm:pt-40 pb-16 sm:pb-24" style={{ textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div style={{ position: "absolute", width: 500, height: 500, background: "#7B2FFF", borderRadius: "50%", filter: "blur(100px)", opacity: 0.1, top: -150, left: -100 }} />
        <div style={{ position: "absolute", width: 400, height: 400, background: "#FF6B4A", borderRadius: "50%", filter: "blur(100px)", opacity: 0.1, bottom: -100, right: -50 }} />
        <Reveal>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(34,212,107,0.1)", border: "1px solid rgba(34,212,107,0.2)", padding: "6px 16px", borderRadius: 100, fontSize: 12, fontWeight: 500, color: "#7AFFB8", letterSpacing: "0.5px", marginBottom: 28 }}>
              <span style={{ width: 6, height: 6, background: "#22D46B", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }} />
              Average response time: under 2 hours
            </div>
            <h1 className="text-[38px] sm:text-[56px] lg:text-[88px]" style={{ fontFamily: "var(--font-hero)", fontWeight: 500, lineHeight: 0.92, letterSpacing: 0, textTransform: "uppercase", color: "#f0eef8", marginBottom: 24 }}>
              We&apos;re here<br />to <span style={{ background: "linear-gradient(107.25deg, #FF6B4A 0%, #FFB347 40%, #7B2FFF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>help</span>
            </h1>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 16, lineHeight: "27px", color: "#9a98aa", maxWidth: 500, margin: "0 auto" }}>
              Whether you have a question, need technical help, or just want to say hi — our team is ready for you.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
