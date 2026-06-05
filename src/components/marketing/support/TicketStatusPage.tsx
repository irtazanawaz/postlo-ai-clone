"use client";

import { useState } from "react";
import LookupView from "./ticket-status/LookupView";
import DetailView from "./ticket-status/DetailView";
import { fetchSupportTicket, type SupportTicketApiResponse } from "@/services/support";
import { type TicketData, type TicketStatus, type TicketUpdate } from "@/types/support";

function normalizeStatus(raw: string): TicketStatus {
  switch (raw.toUpperCase()) {
    case "IN_PROGRESS":  return "In Progress";
    case "RESOLVED":     return "Resolved";
    case "CLOSED":       return "Closed";
    default:             return "Open"; 
  }
}

function formatApiDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function mapApiToTicket(raw: SupportTicketApiResponse): TicketData {
  const status = normalizeStatus(raw.status);
  const isTerminal = raw.status === "RESOLVED" || raw.status === "CLOSED";

  const updates: TicketUpdate[] = raw.updates.map((u, i) => {
    const isLast = i === raw.updates.length - 1;
    return {
      title: u.label,
      date: formatApiDate(u.createdAt),
      description: u.message,
      done: isTerminal || !isLast,
      active: isLast && !isTerminal,
    };
  });

  return {
    id: raw.ticketNumber,
    status,
    subject: `${raw.topic} — ${raw.firstName} ${raw.lastName}`,
    createdAt: formatApiDate(raw.createdAt),
    priority: raw.priority,
    category: raw.topic,
    product: "Postlo",
    environment: "Production",
    assignedTo: { name: "Support Team", role: "Customer Support" },
    lastUpdated: formatApiDate(raw.updatedAt),
    updates,
  };
}

export default function TicketStatusPage() {
  const [ticket, setTicket] = useState<TicketData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (id: string) => {
    setLoading(true);
    setError(null);
    setTicket(null);
    try {
      const data = await fetchSupportTicket(id);
      setTicket(mapApiToTicket(data));
    } catch {
      setError("Ticket not found. Please check the ticket number and try again.");
    } finally {
      setLoading(false);
    }
  };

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
            background: "var(--color-primary)", opacity: 0.08,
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

        {loading && (
          <div className="flex flex-col items-center justify-center gap-4 min-h-[calc(100vh-210px)]">
            <div className="size-10 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--color-muted2)" }}>
              Looking up your ticket…
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center justify-center gap-4 min-h-[calc(100vh-210px)] text-center px-6">
            <div style={{ fontSize: 48 }}>🔍</div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 16, fontWeight: 600, color: "var(--color-off-white)" }}>
              Ticket Not Found
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--color-muted2)", maxWidth: 400 }}>
              {error}
            </p>
            <button
              onClick={() => setError(null)}
              style={{
                marginTop: 8,
                background: "color-mix(in srgb,var(--color-primary) 15%,transparent)",
                border: "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
                color: "var(--color-primary-soft)",
                padding: "8px 20px",
                borderRadius: 8,
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && ticket && (
          <DetailView ticket={ticket} onBack={() => { setTicket(null); setError(null); }} />
        )}

        {!loading && !error && !ticket && (
          <LookupView onSearch={handleSearch} />
        )}
      </section>
    </main>
  );
}
