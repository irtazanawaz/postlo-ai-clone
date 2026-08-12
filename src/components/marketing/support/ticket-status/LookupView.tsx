"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import Reveal from "@/components/marketing/Reveal";

interface LookupViewProps {
  onSearch: (id: string) => void;
}

export default function LookupView({ onSearch }: LookupViewProps) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (value.trim()) onSearch(value.trim());
  };

  return (
    <Reveal>
      <div
        className="flex flex-col justify-center items-center text-center px-6 min-h-[calc(100vh-210px)]"
        style={{ maxWidth: 600, margin: "0 auto" }}
      >
        <div
          className="flex items-center justify-center rounded-2xl mb-6"
          style={{
            width: 72,
            height: 72,
            background: "color-mix(in srgb,var(--color-primary) 12%,transparent)",
            border: "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
          }}
        >
          <Search size={30} style={{ color: "var(--color-primary-soft)" }} />
        </div>

        <h2
          style={{
            fontFamily: "var(--font-hero)",
            fontSize: 32,
            fontWeight: 500,
            color: "var(--color-off-white)",
            marginBottom: 10,
          }}
        >
          View Ticket Status
        </h2>

        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            color: "var(--color-muted2)",
            marginBottom: 32,
            lineHeight: 1.6,
          }}
        >
          Enter your ticket number below to view the latest updates.
        </p>

        <div className="flex gap-3 w-full">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Enter Ticket Number (e.g., PL-2024-05678)"
            style={{
              flex: 1,
              background: "var(--color-dark3)",
              border: "1px solid var(--color-border2)",
              borderRadius: 10,
              padding: "12px 16px",
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "var(--color-off-white)",
              outline: "none",
            }}
            onFocus={(e) =>
              (e.currentTarget.style.borderColor =
                "color-mix(in srgb,var(--color-primary) 60%,transparent)")
            }
            onBlur={(e) =>
              (e.currentTarget.style.borderColor = "var(--color-border2)")
            }
          />
          <button
            onClick={handleSubmit}
            style={{
              background:
                "linear-gradient(135deg,var(--color-primary),var(--color-primary-dark))",
              border: "none",
              borderRadius: 10,
              padding: "12px 22px",
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--color-on-primary)",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            View Status
          </button>
        </div>

        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 12,
            color: "var(--color-muted)",
            marginTop: 14,
          }}
        >
          You can find your ticket number in the confirmation email.
        </p>
      </div>
    </Reveal>
  );
}
