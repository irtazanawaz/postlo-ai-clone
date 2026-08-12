import { PRICING_COMPARE_ROWS } from "@/lib/landing-constants";
import Reveal from "@/components/marketing/Reveal";

function CellVal({
  val,
  highlight,
}: {
  val: string | boolean;
  highlight?: boolean;
}) {
  if (val === true)
    return <span style={{ color: "#22D46B", fontSize: 16 }}>✓</span>;
  if (val === false)
    return <span style={{ color: "var(--color-muted)", fontSize: 16 }}>—</span>;
  return (
    <span
      style={{
        fontFamily: "var(--font-hero)",
        fontWeight: 700,
        fontSize: 15,
        color: highlight ? "var(--color-primary)" : "var(--color-off-white)",
      }}
    >
      {val}
    </span>
  );
}

export default function PricingCompare() {
  return (
    <section className="px-6 sm:px-16 py-16 sm:py-20 bg-dark2">
      <div className="max-w-275 mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-3.5">
              Full Comparison
            </p>
            <h2
              className="text-[24px] md:text-[36px] lg:text-[52px] leading-tight lg:leading-15.75"
              style={{
                fontFamily: "var(--font-hero)",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: 0,
                color: "var(--color-off-white)",
              }}
            >
              Compare all features
            </h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                minWidth: 560,
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: "left",
                      width: "40%",
                      fontFamily: "var(--font-sans)",
                      fontWeight: 600,
                      fontSize: 15,
                      color: "var(--color-off-white)",
                      padding: "16px 24px 20px",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    Feature
                  </th>
                  <th
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 600,
                      fontSize: 15,
                      color: "var(--color-off-white)",
                      padding: "16px 24px 20px",
                      textAlign: "center",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    Starter
                  </th>
                  <th
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 600,
                      fontSize: 15,
                      padding: "16px 24px 20px",
                      textAlign: "center",
                      color: "var(--color-primary-soft)",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    Creator ✦
                  </th>
                  <th
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 600,
                      fontSize: 15,
                      color: "var(--color-off-white)",
                      padding: "16px 24px 20px",
                      textAlign: "center",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    Agency
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRICING_COMPARE_ROWS.map((row, i) =>
                  row.section ? (
                    <tr key={i}>
                      <td
                        colSpan={4}
                        style={{
                          padding: "28px 24px 8px",
                          fontFamily: "var(--font-sans)",
                          fontWeight: 600,
                          fontSize: 11,
                          letterSpacing: "2px",
                          textTransform: "uppercase",
                          color: "var(--color-primary-soft)",
                          borderBottom: "1px solid var(--color-border)",
                        }}
                      >
                        {row.section}
                      </td>
                    </tr>
                  ) : (
                    <tr key={i}>
                      <td
                        style={{
                          padding: "16px 24px",
                          fontFamily: "var(--font-sans)",
                          fontWeight: 400,
                          fontSize: 14,
                          color: "var(--color-muted2)",
                          borderBottom: "1px solid var(--color-border)",
                        }}
                      >
                        {row.feature}
                      </td>
                      <td
                        style={{
                          padding: "16px 24px",
                          textAlign: "center",
                          borderBottom: "1px solid var(--color-border)",
                        }}
                      >
                        <CellVal val={row.starter!} />
                      </td>
                      <td
                        style={{
                          padding: "16px 24px",
                          textAlign: "center",
                          borderBottom: "1px solid var(--color-border)",
                        }}
                      >
                        <CellVal
                          val={row.creator!}
                          highlight={typeof row.creator === "string"}
                        />
                      </td>
                      <td
                        style={{
                          padding: "16px 24px",
                          textAlign: "center",
                          borderBottom: "1px solid var(--color-border)",
                        }}
                      >
                        <CellVal
                          val={row.agency!}
                          highlight={
                            typeof row.agency === "string" &&
                            row.agency !== row.starter
                          }
                        />
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
