import type { Metadata } from "next";
import Reveal from "@/components/marketing/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy – Postlo AI",
  description:
    "Read Postlo AI's privacy policy. Learn how we collect, use, and protect your personal data when you use our AI social media management platform.",
  alternates: {
    canonical: "https://postlo.ai/privacy",
  },
  openGraph: {
    url: "https://postlo.ai/privacy",
    title: "Privacy Policy – Postlo AI",
    description:
      "Read Postlo AI's privacy policy. Learn how we collect, use, and protect your personal data.",
  },
};

const EFFECTIVE_DATE = "April 10, 2026";

const PrivacyPage = () => {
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
                Privacy Policy
              </h1>
              <p className="font-light text-[15px] leading-6.5 text-muted2 max-w-190 mx-auto">
                This policy explains what information Postlo.ai collects, how we
                use it, and the choices you have when you use our website and
                app.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 sm:px-16 pb-20 sm:pb-28">
        <div className="max-w-4xl mx-auto pt-5">
          <div className="rounded-2xl bg-dark3 border border-border px-5 py-5.5 mb-4.5">
            <p className="text-[13px] leading-5.5 text-muted2">
              If you have any questions about this policy, contact us at{" "}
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
            <Section title="1) Information We Collect">
              <SectionList
                items={[
                  <>
                    <Strong>Account information</Strong> (name, email,
                    authentication identifiers) when you sign up or log in.
                  </>,
                  <>
                    <Strong>Connected account data</Strong> (social platform
                    identifiers, usernames, profile pictures, and authorization
                    tokens) when you connect third-party accounts.
                  </>,
                  <>
                    <Strong>Content you provide</Strong> (captions, prompts,
                    drafts, scheduled posts) and any files you upload
                    (images/videos).
                  </>,
                  <>
                    <Strong>Usage and device data</Strong> (pages viewed,
                    features used, approximate location from IP, browser/device
                    information) for security and analytics.
                  </>,
                ]}
              />
            </Section>

            <Section title="2) How We Use Information">
              <SectionList
                items={[
                  "Provide, operate, and maintain Postlo.ai (publishing, scheduling, media uploads, and connected accounts).",
                  "Process your requests, including generating AI-assisted content and enabling cross-platform publishing.",
                  "Communicate with you about your account, updates, security alerts, and support requests.",
                  "Detect, prevent, and investigate fraud, abuse, and security incidents.",
                  "Improve our product, performance, and user experience.",
                ]}
              />
            </Section>

            <Section title="3) Sharing and Disclosure">
              <p className="text-sm leading-6 text-muted2 mb-2">
                We share information only as needed to run Postlo.ai, including
                with:
              </p>
              <SectionList
                items={[
                  <>
                    <Strong>Social platforms you connect</Strong> (to publish
                    content and retrieve basic integration details).
                  </>,
                  <>
                    <Strong>Service providers</Strong> who help us host, store,
                    and deliver the service (e.g., infrastructure, file storage,
                    analytics, and customer support tools).
                  </>,
                  <>
                    <Strong>Legal and safety</Strong> when required by law, or
                    to protect rights, safety, and security.
                  </>,
                ]}
              />
            </Section>

            <Section title="4) TikTok Integration and Data">
              <p className="text-sm leading-6 text-muted2">
                When you connect your TikTok account, Postlo.ai accesses your
                TikTok username, profile information, and authorization tokens
                to enable content publishing on your behalf. We do not store
                TikTok video data beyond what is necessary to complete a publish
                request. Your TikTok data is governed by{" "}
                <a
                  href="https://www.tiktok.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-soft font-medium hover:opacity-90"
                >
                  TikTok&apos;s Privacy Policy
                </a>{" "}
                in addition to ours.
              </p>
            </Section>

            <Section title="5) Cookies and Similar Technologies">
              <p className="text-sm leading-6 text-muted2">
                We use cookies and similar technologies to keep you signed in,
                remember preferences, and understand how the site is used. You
                can control cookies through your browser settings.
              </p>
            </Section>

            <Section title="6) Data Retention">
              <p className="text-sm leading-6 text-muted2">
                We retain information for as long as needed to provide the
                service, comply with legal obligations, resolve disputes, and
                enforce agreements. You can remove connected accounts and delete
                content within the product where available.
              </p>
            </Section>

            <Section title="7) Security">
              <p className="text-sm leading-6 text-muted2">
                We use reasonable technical and organizational measures to
                protect your information. No method of transmission or storage
                is 100% secure, so we cannot guarantee absolute security.
              </p>
            </Section>

            <Section title="8) Your Choices">
              <SectionList
                items={[
                  "Access and update certain account information through your settings.",
                  "Disconnect social accounts at any time from Connected Accounts.",
                  "Opt out of non-essential marketing emails (where provided) by using the unsubscribe link.",
                ]}
              />
            </Section>

            <Section title="9) Children's Privacy">
              <p className="text-sm leading-6 text-muted2">
                Postlo.ai is not directed to children under 13, and we do not
                knowingly collect personal information from children.
              </p>
            </Section>

            <Section title="10) Changes to This Policy">
              <p className="text-sm leading-6 text-muted2">
                We may update this policy from time to time. If we make material
                changes, we will post the updated policy on this page and update
                the effective date.
              </p>
            </Section>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPage;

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
