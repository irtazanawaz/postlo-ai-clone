import Link from "next/link";
import Reveal from "@/components/marketing/Reveal";

export default function SupportStatus() {
  return (
    <Reveal>
      <div
        className="px-6 sm:px-16 py-7"
        style={{
          background: "var(--color-dark3)",
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 14,
              fontWeight: 600,
              color: "#22D46B",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                background: "#22D46B",
                borderRadius: "50%",
                display: "inline-block",
              }}
            />
            All systems operational
          </div>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {[
              ["green", "Publishing Engine"],
              ["green", "Analytics"],
              ["green", "AI Features"],
              ["green", "Scheduling"],
              ["yellow", "API (minor delays)"],
            ].map(([color, label]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: "var(--color-muted2)",
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: color === "green" ? "#22D46B" : "#F5C542",
                    display: "inline-block",
                  }}
                />
                {label}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: "var(--color-muted)" }}>
            Last checked: 2 min ago ·{" "}
            <Link href="/support/ticket-status" style={{ color: "var(--color-primary-soft)", textDecoration: "none" }}>
              View status page →
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
