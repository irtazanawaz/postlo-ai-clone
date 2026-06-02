"use client";

import { useState } from "react";
import LookupView from "./ticket-status/LookupView";
import DetailView from "./ticket-status/DetailView";
import { MOCK_TICKET } from "@/types/support";

export default function TicketStatusPage() {
  const [ticketId, setTicketId] = useState<string | null>(null);

  return (
    <main
      style={{
        background: "var(--color-dark)",
        color: "var(--color-off-white)",
        fontFamily: "var(--font-sans)",
        minHeight: "100vh",
      }}
    >
      <section className="relative overflow-hidden px-4 pt-32 pb-20">
        <div
          style={{
            position: "absolute", width: 600, height: 600,
            left: -120, top: -150,
            background: "var(--color-purple)", opacity: 0.08,
            filter: "blur(60px)", borderRadius: 300, pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute", width: 400, height: 400,
            right: -80, bottom: -80,
            background: "#ff6b4a", opacity: 0.07,
            filter: "blur(60px)", borderRadius: 200, pointerEvents: "none",
          }}
        />

        {ticketId ? (
          <DetailView ticket={MOCK_TICKET} onBack={() => setTicketId(null)} />
        ) : (
          <LookupView onSearch={setTicketId} />
        )}
      </section>
    </main>
  );
}
