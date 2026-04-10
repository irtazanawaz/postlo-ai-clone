import Reveal from "@/components/marketing/Reveal";

export default function PrivacyPage() {
  const effectiveDate = "April 10, 2026";

  return (
    <main style={{ background: "#0A0A0F", color: "#F0EEF8", fontFamily: "var(--font-sans)", overflowX: "hidden" }}>
      <section className="px-6 sm:px-16 pt-28 sm:pt-36 pb-10 sm:pb-14" style={{ position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            width: 650,
            height: 650,
            left: -140,
            top: -180,
            background: "#7b2fff",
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
            width: 520,
            height: 520,
            right: -120,
            bottom: -140,
            background: "#ff6b4a",
            opacity: 0.10,
            filter: "blur(60px)",
            borderRadius: 260,
            zIndex: 2,
            pointerEvents: "none",
          }}
        />

        <div className="max-w-4xl mx-auto" style={{ position: "relative", zIndex: 3 }}>
          <Reveal>
            <div style={{ textAlign: "center" }}>
              <p
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(123,47,255,0.10)",
                  border: "1px solid rgba(123,47,255,0.22)",
                  padding: "6px 14px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 500,
                  color: "#B78FFF",
                  letterSpacing: "0.5px",
                  marginBottom: 18,
                }}
              >
                Effective: {effectiveDate}
              </p>
              <h1
                className="text-[34px] sm:text-[48px] lg:text-[64px]"
                style={{
                  fontFamily: "var(--font-hero)",
                  fontWeight: 500,
                  lineHeight: 0.95,
                  textTransform: "uppercase",
                  color: "#f0eef8",
                  marginBottom: 16,
                }}
              >
                Privacy Policy
              </h1>
              <p style={{ fontWeight: 300, fontSize: 15, lineHeight: "26px", color: "#9a98aa", maxWidth: 760, margin: "0 auto" }}>
                This policy explains what information Postlo.ai collects, how we use it, and the choices you have when you use our website and app.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 sm:px-16 pb-20 sm:pb-28">
        <div className="max-w-4xl mx-auto pt-5">
          <div
            className="rounded-2xl my-2"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              padding: "22px 20px",
              marginBottom: 18,
            }}
          >
            <p style={{ fontSize: 13, lineHeight: "22px", color: "#9a98aa" }}>
              If you have any questions about this policy, contact us at{" "}
              <a href="mailto:support@postlo.ai" className="hover:opacity-90" style={{ color: "#B78FFF", fontWeight: 500 }}>
                support@postlo.ai
              </a>
              .
            </p>
          </div>

          <div className="flex flex-col gap-6" style={{ color: "#C8C6D6" }}>
            <div>
              <h2 style={{ fontFamily: "var(--font-hero)", fontSize: 18, letterSpacing: 0.5, color: "#F0EEF8", marginBottom: 10 }}>
                1) Information We Collect
              </h2>
              <ul className="list-disc pl-5" style={{ fontSize: 14, lineHeight: "24px", color: "#9a98aa", display: "flex", flexDirection: "column", gap: 8 }}>
                <li>
                  <span style={{ color: "#F0EEF8", fontWeight: 600 }}>Account information</span> (name, email, authentication identifiers) when you sign up or log in.
                </li>
                <li>
                  <span style={{ color: "#F0EEF8", fontWeight: 600 }}>Connected account data</span> (social platform identifiers, usernames, profile pictures, and authorization tokens) when you connect third-party accounts.
                </li>
                <li>
                  <span style={{ color: "#F0EEF8", fontWeight: 600 }}>Content you provide</span> (captions, prompts, drafts, scheduled posts) and any files you upload (images/videos).
                </li>
                <li>
                  <span style={{ color: "#F0EEF8", fontWeight: 600 }}>Usage and device data</span> (pages viewed, features used, approximate location from IP, browser/device information) for security and analytics.
                </li>
              </ul>
            </div>

            <div>
              <h2 style={{ fontFamily: "var(--font-hero)", fontSize: 18, letterSpacing: 0.5, color: "#F0EEF8", marginBottom: 10 }}>
                2) How We Use Information
              </h2>
              <ul className="list-disc pl-5" style={{ fontSize: 14, lineHeight: "24px", color: "#9a98aa", display: "flex", flexDirection: "column", gap: 8 }}>
                <li>Provide, operate, and maintain Postlo.ai (publishing, scheduling, media uploads, and connected accounts).</li>
                <li>Process your requests, including generating AI-assisted content and enabling cross-platform publishing.</li>
                <li>Communicate with you about your account, updates, security alerts, and support requests.</li>
                <li>Detect, prevent, and investigate fraud, abuse, and security incidents.</li>
                <li>Improve our product, performance, and user experience.</li>
              </ul>
            </div>

            <div>
              <h2 style={{ fontFamily: "var(--font-hero)", fontSize: 18, letterSpacing: 0.5, color: "#F0EEF8", marginBottom: 10 }}>
                3) Sharing and Disclosure
              </h2>
              <p style={{ fontSize: 14, lineHeight: "24px", color: "#9a98aa" }}>
                We share information only as needed to run Postlo.ai, including with:
              </p>
              <ul className="list-disc pl-5 mt-2" style={{ fontSize: 14, lineHeight: "24px", color: "#9a98aa", display: "flex", flexDirection: "column", gap: 8 }}>
                <li>
                  <span style={{ color: "#F0EEF8", fontWeight: 600 }}>Social platforms you connect</span> (to publish content and retrieve basic integration details).
                </li>
                <li>
                  <span style={{ color: "#F0EEF8", fontWeight: 600 }}>Service providers</span> who help us host, store, and deliver the service (e.g., infrastructure, file storage, analytics, and customer support tools).
                </li>
                <li>
                  <span style={{ color: "#F0EEF8", fontWeight: 600 }}>Legal and safety</span> when required by law, or to protect rights, safety, and security.
                </li>
              </ul>
            </div>

            <div>
              <h2 style={{ fontFamily: "var(--font-hero)", fontSize: 18, letterSpacing: 0.5, color: "#F0EEF8", marginBottom: 10 }}>
                4) Cookies and Similar Technologies
              </h2>
              <p style={{ fontSize: 14, lineHeight: "24px", color: "#9a98aa" }}>
                We use cookies and similar technologies to keep you signed in, remember preferences, and understand how the site is used. You can control cookies through your browser settings.
              </p>
            </div>

            <div>
              <h2 style={{ fontFamily: "var(--font-hero)", fontSize: 18, letterSpacing: 0.5, color: "#F0EEF8", marginBottom: 10 }}>
                5) Data Retention
              </h2>
              <p style={{ fontSize: 14, lineHeight: "24px", color: "#9a98aa" }}>
                We retain information for as long as needed to provide the service, comply with legal obligations, resolve disputes, and enforce agreements. You can remove connected accounts and delete content within the product where available.
              </p>
            </div>

            <div>
              <h2 style={{ fontFamily: "var(--font-hero)", fontSize: 18, letterSpacing: 0.5, color: "#F0EEF8", marginBottom: 10 }}>
                6) Security
              </h2>
              <p style={{ fontSize: 14, lineHeight: "24px", color: "#9a98aa" }}>
                We use reasonable technical and organizational measures to protect your information. No method of transmission or storage is 100% secure, so we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 style={{ fontFamily: "var(--font-hero)", fontSize: 18, letterSpacing: 0.5, color: "#F0EEF8", marginBottom: 10 }}>
                7) Your Choices
              </h2>
              <ul className="list-disc pl-5" style={{ fontSize: 14, lineHeight: "24px", color: "#9a98aa", display: "flex", flexDirection: "column", gap: 8 }}>
                <li>Access and update certain account information through your settings.</li>
                <li>Disconnect social accounts at any time from Connected Accounts.</li>
                <li>Opt out of non-essential marketing emails (where provided) by using the unsubscribe link.</li>
              </ul>
            </div>

            <div>
              <h2 style={{ fontFamily: "var(--font-hero)", fontSize: 18, letterSpacing: 0.5, color: "#F0EEF8", marginBottom: 10 }}>
                8) Children&apos;s Privacy
              </h2>
              <p style={{ fontSize: 14, lineHeight: "24px", color: "#9a98aa" }}>
                Postlo.ai is not directed to children under 13, and we do not knowingly collect personal information from children.
              </p>
            </div>

            <div>
              <h2 style={{ fontFamily: "var(--font-hero)", fontSize: 18, letterSpacing: 0.5, color: "#F0EEF8", marginBottom: 10 }}>
                9) Changes to This Policy
              </h2>
              <p style={{ fontSize: 14, lineHeight: "24px", color: "#9a98aa" }}>
                We may update this policy from time to time. If we make material changes, we will post the updated policy on this page and update the effective date.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

