import { PRICING_COMPARE_ROWS } from "@/lib/landing-constants";
import Reveal from "@/components/landing/Reveal";

function CellVal({ val, highlight }: { val: string | boolean; highlight?: boolean }) {
  if (val === true)  return <span style={{ color: "#22D46B", fontSize: 16 }}>✓</span>;
  if (val === false) return <span style={{ color: "#6B6880", fontSize: 16 }}>—</span>;
  return <span style={{ fontFamily: "var(--font-hero)", fontWeight: 700, fontSize: 15, color: highlight ? "#7B2FFF" : "var(--off-white)" }}>{val}</span>;
}

export default function PricingCompare() {
  return (
    <section style={{ padding: "80px 60px", background: "#12121A" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, lineHeight: "14px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#ff6b4a", marginBottom: 14 }}>Full Comparison</p>
            <h2 style={{ fontFamily: "var(--font-hero)", fontWeight: 500, fontSize: "clamp(2rem,5vw,60px)", lineHeight: "63px", textTransform: "uppercase", letterSpacing: 0, color: "#f0eef8" }}>Compare all features</h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", width: "40%", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 15, color: "#f0eef8", padding: "16px 24px 20px" }}>Feature</th>
                  <th style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 15, color: "#f0eef8", padding: "16px 24px 20px", textAlign: "center" }}>Starter</th>
                  <th style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 15, padding: "16px 24px 20px", textAlign: "center", color: "#7B2FFF" }}>Creator ✦</th>
                  <th style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 15, color: "#f0eef8", padding: "16px 24px 20px", textAlign: "center" }}>Agency</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_COMPARE_ROWS.map((row, i) =>
                  row.section ? (
                    <tr key={i}>
                      <td colSpan={4} style={{ padding: "28px 24px 8px", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: "#7B2FFF" }}>{row.section}</td>
                    </tr>
                  ) : (
                    <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                      <td style={{ padding: "16px 24px", fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 14, color: "#9a98aa" }}>{row.feature}</td>
                      <td style={{ padding: "16px 24px", textAlign: "center" }}><CellVal val={row.starter!} /></td>
                      <td style={{ padding: "16px 24px", textAlign: "center" }}><CellVal val={row.creator!} highlight={typeof row.creator === "string"} /></td>
                      <td style={{ padding: "16px 24px", textAlign: "center" }}><CellVal val={row.agency!} highlight={typeof row.agency === "string" && row.agency !== row.starter} /></td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
