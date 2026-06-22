import type { Metadata } from "next";
import TicketStatusPage from "@/components/marketing/support/TicketStatusPage";

export const metadata: Metadata = {
  title: "Check Ticket Status – Postlo AI Support",
  description: "Track the status of your Postlo AI support request.",
  alternates: {
    canonical: "https://postlo.ai/support/ticket-status",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  return <TicketStatusPage />;
}
