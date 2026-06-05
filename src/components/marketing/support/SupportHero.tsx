import Reveal from "@/components/marketing/Reveal";

export default function SupportHero() {
  return (
    <>
      <style>{`@keyframes pulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.5; transform:scale(1.3); } }`}</style>
      <section
        className="px-6 sm:px-16 pt-32 sm:pt-40 pb-16 sm:pb-24"
        style={{
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 650,
            height: 650,
            left: -120,
            top: -150,
            background: "var(--color-primary)",
            opacity: 0.12,
            filter: "blur(60px)",
            borderRadius: 325,
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            right: -80,
            bottom: -100,
            background: "#ff6b4a",
            opacity: 0.11,
            filter: "blur(60px)",
            borderRadius: 250,
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "55%",
            right: "26.77%",
            top: "40%",
            bottom: "30.83%",
            background: "#2fffdc",
            opacity: 0.05,
            filter: "blur(60px)",
            borderRadius: 175,
            zIndex: 3,
            pointerEvents: "none",
          }}
        />
        <Reveal>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(34,212,107,0.1)",
                border: "1px solid rgba(34,212,107,0.2)",
                padding: "6px 16px",
                borderRadius: 100,
                fontSize: 12,
                fontWeight: 500,
                color: "var(--color-green-text)",
                letterSpacing: "0.5px",
                marginBottom: 22,
                overflow: "hidden",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  background: "#22D46B",
                  borderRadius: "50%",
                  display: "inline-block",
                  animation: "pulse 2s infinite",
                }}
              />
              Average Response Time: Under 2 Hours
            </div>
            <h1
              className="text-[38px] sm:text-[50px] lg:text-[74px] max-w-275 mx-auto"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                lineHeight: 0.92,
                letterSpacing: 0,
                textTransform: "uppercase",
                color: "var(--color-off-white)",
                marginBottom: 24,
              }}
            >
              We&apos;re Here to Help You{" "}
              <span
                style={{
                  background:
                    "linear-gradient(107.25deg, #FF6B4A 0%, #FFB347 40%, #7B2FFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Succeed
              </span>
            </h1>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: 16,
                lineHeight: "27px",
                color: "var(--color-muted2)",
                maxWidth: 500,
                margin: "0 auto",
              }}
            >
              Whether you have a product question, need technical support, or
              want help getting started, the Postlo team is ready to assist you
              quickly and clearly.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
