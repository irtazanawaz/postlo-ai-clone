import type { Metadata } from "next";
import Reveal from "@/components/marketing/Reveal";

export const metadata: Metadata = {
  title: "Terms of Service – Postlo AI",
  description:
    "Read Postlo AI's terms of service. These terms govern your access to our AI social media management platform, AI tools, scheduling, and multi-platform publishing services.",
  alternates: {
    canonical: "https://postlo.ai/terms",
  },
  openGraph: {
    url: "https://postlo.ai/terms",
    title: "Terms of Service – Postlo AI",
    description:
      "Read Postlo AI's terms of service governing access to our AI social media management platform.",
  },
};

const EFFECTIVE_DATE = "April 10, 2026";

const TermsPage = () => {
  return (
    <main className="bg-[var(--color-dark)] text-off-white font-sans overflow-x-hidden">
      <section className="relative overflow-hidden px-6 sm:px-16 pt-28 sm:pt-36 pb-10 sm:pb-14">
        <div className="absolute w-162.5 h-162.5 -left-35 -top-45 bg-primary opacity-12 blur-[60px] rounded-full pointer-events-none z-1" />
        <div className="absolute w-130 h-130 -right-30 -bottom-35 bg-coral opacity-10 blur-[60px] rounded-full pointer-events-none z-2" />

        <div className="relative z-3 max-w-4xl mx-auto py-8">
          <Reveal>
            <div className="text-center">
              <p className="inline-flex items-center gap-2 bg-primary/10 border border-primary/22 px-3.5 py-1.5 rounded-full text-xs font-medium text-primary-soft tracking-[0.5px] mb-4.5">
                Effective: {EFFECTIVE_DATE}
              </p>
              <h1
                className="text-[34px] sm:text-[48px] lg:text-[64px] font-hero font-medium uppercase text-off-white mb-4"
                style={{ lineHeight: 0.95 }}
              >
                Terms of Service
              </h1>
              <p className="font-light text-[15px] leading-6.5 text-muted2 max-w-190 mx-auto">
                These terms govern your access to and use of Postlo.ai,
                including our website, applications, and related services.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 sm:px-16 pb-20 sm:pb-28">
        <div className="max-w-4xl mx-auto pt-5">
          <div className="rounded-2xl bg-dark3 border border-border px-5 py-5.5 mb-4.5">
            <p className="text-[13px] leading-5.5 text-muted2">
              By using Postlo.ai, you agree to these terms. If you have any
              questions, contact us at{" "}
              <a
                href="mailto:support@postlo.ai"
                className="text-primary-soft font-medium hover:opacity-90"
              >
                support@postlo.ai
              </a>
              .
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <Section title="1) Use of the Service">
              <p className="text-sm leading-6 text-muted2">
                You may use Postlo.ai only in compliance with these terms and
                all applicable laws. You are responsible for your account, your
                connected third-party platforms, and any activity that occurs
                under your access.
              </p>
            </Section>

            <Section title="2) Eligibility and Accounts">
              <SectionList
                items={[
                  "You must provide accurate information when creating an account.",
                  "You are responsible for maintaining the security of your login credentials.",
                  "You must notify us promptly if you believe your account has been accessed without authorization.",
                ]}
              />
            </Section>

            <Section title="3) Connected Platforms and Content">
              <SectionList
                items={[
                  <>
                    <Strong>Your content remains yours.</Strong> You retain
                    ownership of captions, media, prompts, drafts, and other
                    materials you submit to Postlo.ai.
                  </>,
                  <>
                    <Strong>Service permissions.</Strong> You authorize us to
                    process, format, store, and transmit your content as needed
                    to provide publishing, scheduling, and related features.
                  </>,
                  <>
                    <Strong>Third-party platforms.</Strong> Your use of
                    connected social platforms is also subject to those
                    platforms&apos; own terms and policies. When you connect
                    your TikTok account, your use of TikTok through Postlo.ai is
                    also subject to{" "}
                    <a
                      href="https://www.tiktok.com/legal/terms-of-service"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-soft font-medium hover:opacity-90"
                    >
                      TikTok&apos;s Terms of Service
                    </a>
                    . Postlo.ai uses TikTok&apos;s API to publish content on
                    your behalf.
                  </>,
                ]}
              />
            </Section>

            <Section title="4) Acceptable Use">
              <p className="text-sm leading-6 text-muted2 mb-2">
                You agree not to use Postlo.ai to:
              </p>
              <SectionList
                items={[
                  "Violate laws, regulations, or the rights of others.",
                  "Upload or publish unlawful, infringing, abusive, deceptive, or malicious content.",
                  "Interfere with the security, integrity, or performance of the service.",
                  "Attempt to gain unauthorized access to accounts, systems, or data.",
                ]}
              />
            </Section>

            <Section title="5) AI Features">
              <p className="text-sm leading-6 text-muted2">
                AI-generated outputs may be incomplete or inaccurate and should
                be reviewed before use or publication. You are responsible for
                verifying that generated captions, images, videos, and other
                outputs are appropriate for your intended use.
              </p>
            </Section>

            <Section title="6) Billing and Subscription Terms">
              <SectionList
                items={[
                  "Paid features may require an active subscription or usage-based purchase.",
                  "Fees, billing periods, and included limits are presented at the time of purchase.",
                  "Unless stated otherwise, subscriptions renew automatically until cancelled.",
                  "Failure to pay may result in suspension or limitation of paid features.",
                ]}
              />
            </Section>

            <Section title="7) Termination">
              <p className="text-sm leading-6 text-muted2">
                We may suspend or terminate access to Postlo.ai if you violate
                these terms, create risk for other users, or misuse the service.
                You may stop using the service at any time.
              </p>
            </Section>

            <Section title="8) Disclaimers">
              <p className="text-sm leading-6 text-muted2">
                Postlo.ai is provided on an &quot;as is&quot; and &quot;as
                available&quot; basis. To the fullest extent permitted by law,
                we disclaim warranties of merchantability, fitness for a
                particular purpose, non-infringement, and uninterrupted
                availability.
              </p>
            </Section>

            <Section title="9) Limitation of Liability">
              <p className="text-sm leading-6 text-muted2">
                To the fullest extent permitted by law, Postlo.ai and its
                affiliates will not be liable for indirect, incidental, special,
                consequential, or punitive damages, or for any loss of profits,
                revenues, data, or goodwill arising from your use of the
                service.
              </p>
            </Section>

            <Section title="10) Changes to These Terms">
              <p className="text-sm leading-6 text-muted2">
                We may update these terms from time to time. If we make material
                changes, we will post the updated terms on this page and revise
                the effective date above.
              </p>
            </Section>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TermsPage;

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-hero text-lg tracking-[0.5px] text-off-white mb-2.5">
        {title}
      </h2>
      {children}
    </div>
  );
}

function SectionList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-5 flex flex-col gap-2 text-sm leading-6 text-muted2">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function Strong({ children }: { children: React.ReactNode }) {
  return <span className="text-off-white font-semibold">{children}</span>;
}
