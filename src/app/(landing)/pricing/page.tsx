"use client";

import { useState } from "react";

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <main style={{ background: "#0A0A0F", color: "#F0EEF8", fontFamily: "var(--font-sans)", overflowX: "hidden" }}>
      Pricing
    </main>
  );
}
