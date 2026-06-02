import type { Metadata } from "next";
import TicketStatusPage from "@/components/marketing/support/TicketStatusPage";

export const metadata: Metadata = {
  title: "View Ticket Status – Postlo Support",
};

export default function Page() {
  return <TicketStatusPage />;
}
