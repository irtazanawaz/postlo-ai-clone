import Link from "next/link";
import ThemeLogo from "@/components/ui/ThemeLogo";
import { FOOTER_NAV, FOOTER_SOCIALS } from "@/lib/landing-constants";
import Reveal from "@/components/marketing/Reveal";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--color-dark2)",
        borderTop: "1px solid var(--color-border)",
        padding: "54px 24px 40px",
      }}
    >
      <div className="max-w-450 mx-auto px-6 md:px-10 lg:px-15">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between gap-10 mb-14">
            <div style={{ maxWidth: 240 }}>
              <Link href="/">
                <ThemeLogo
                  alt="Postlo"
                  height={32}
                />
              </Link>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 300,
                  fontSize: 13,
                  lineHeight: "21px",
                  color: "var(--color-muted2)",
                  marginTop: 14,
                }}
              >
                The all-in-one AI creator platform for content creation, media
                generation, and cross-platform publishing.
              </p>
            </div>

            <div className="flex flex-row flex-wrap gap-8 sm:gap-14">
              {Object.entries(FOOTER_NAV).map(([group, items]) => (
                <div key={group}>
                  <p
                    style={{
                      fontFamily: "var(--font-hero)",
                      fontWeight: 700,
                      fontSize: 14,
                      lineHeight: "14px",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      color: "var(--color-muted)",
                      marginBottom: 18,
                    }}
                  >
                    {group}
                  </p>
                  <ul
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    {items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="transition-colors text-muted2 hover:text-off-white"
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontWeight: 300,
                            fontSize: 13,
                            lineHeight: "17px",
                          }}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{
              paddingTop: 28,
              borderTop: "1px solid var(--color-border)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 400,
                fontSize: 13,
                lineHeight: "17px",
                color: "var(--color-muted)",
              }}
            >
              &copy; {new Date().getFullYear()} Postlo.ai — Post Once. Reach
              All.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/support"
                className="transition-all hover:-translate-y-0.5 hover:bg-primary/15 hover:border-primary/30"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: 34,
                  padding: "0 16px",
                  background: "var(--color-dark3)",
                  border: "1px solid var(--color-border)",
                  borderRadius: 8,
                  fontFamily: "var(--font-sans)",
                  fontWeight: 500,
                  fontSize: 13,
                  lineHeight: "17px",
                  color: "var(--color-off-white)",
                }}
              >
                Support
              </Link>
              <div className="flex items-center gap-2">
                {FOOTER_SOCIALS.map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="flex items-center justify-center transition-all hover:-translate-y-0.5 hover:bg-primary/15 hover:border-primary/30"
                    style={{
                      width: 34,
                      height: 34,
                      background: "var(--color-dark3)",
                      border: "1px solid var(--color-border)",
                      borderRadius: 8,
                    }}
                  >
                    <Icon color="var(--color-off-white)" size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
