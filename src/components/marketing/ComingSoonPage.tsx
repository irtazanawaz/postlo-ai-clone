import Link from "next/link";
import Reveal from "@/components/marketing/Reveal";

type ComingSoonPageProps = {
  title: string;
  description: string;
};

export default function ComingSoonPage({
  title,
  description,
}: ComingSoonPageProps) {
  return (
    <main className="bg-[var(--color-dark)] text-off-white font-sans overflow-x-hidden">
      <section className="relative overflow-hidden px-6 sm:px-16 pt-28 sm:pt-28 pb-20 sm:pb-28 min-h-[calc(100vh-64px)] flex items-center">
        <div className="absolute w-162.5 h-162.5 -left-35 -top-45 bg-primary opacity-12 blur-[60px] rounded-full pointer-events-none z-1" />
        <div className="absolute w-130 h-130 -right-30 -bottom-35 bg-coral opacity-10 blur-[60px] rounded-full pointer-events-none z-2" />

        <div className="relative z-3 max-w-4xl mx-auto w-full">
          <Reveal>
            <div className="text-center">
              <h1
                className="text-[34px] sm:text-[48px] lg:text-[64px] font-medium capitalize mb-4"
                style={{
                  fontFamily: "var(--font-hero)",
                  lineHeight: 1.2,
                  paddingBottom: "0.15em",
                  background:
                    "linear-gradient(99.02deg,#FF6B4A 0%,#FFB347 50%,#7B2FFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {title}
              </h1>
              <p className="font-light text-[15px] leading-6.5 text-muted2 max-w-xl mx-auto mb-8 px-4">
                {description}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="max-w-3xl mx-auto rounded-2xl bg-dark3 border border-border px-5 sm:px-7 py-6 sm:py-7 text-center">
              <p className="text-sm leading-6 text-muted2 max-w-2xl mx-auto">
                This page is still in progress. You can keep exploring the live
                parts of Postlo.ai for now, and come back once this section is
                ready.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
                <Link
                  href="/"
                  className="btn-primary-glow px-5.5 py-2.5 rounded-full text-on-primary text-[13px] font-semibold whitespace-nowrap transition-all hover:opacity-90 active:scale-95"
                  style={{ background: "var(--color-primary)" }}
                >
                  Back to Home
                </Link>
                <Link
                  href="/support"
                  className="px-5.5 py-2.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all hover:bg-(--hover-subtle)"
                  style={{
                    border: "1px solid var(--color-border2)",
                    color: "var(--color-off-white)",
                  }}
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
