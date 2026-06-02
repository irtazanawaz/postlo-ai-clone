export type TicketStatus = "Open" | "In Progress" | "Resolved" | "Closed";

export interface TicketUpdate {
  title: string;
  date: string;
  description: string;
  done: boolean;
  active?: boolean;
}

export interface TicketData {
  id: string;
  status: TicketStatus;
  subject: string;
  createdAt: string;
  priority: string;
  category: string;
  product: string;
  environment: string;
  assignedTo: { name: string; role: string };
  lastUpdated: string;
  updates: TicketUpdate[];
}

export const TIMELINE_STEPS = [
  "Ticket Created",
  "Acknowledged",
  "In Progress",
  "Resolved",
  "Closed",
] as const;

export const STATUS_STYLES: Record<
  TicketStatus,
  { color: string; bg: string; border: string }
> = {
  Open:          { color: "#22D46B", bg: "rgba(34,212,107,0.12)",  border: "rgba(34,212,107,0.3)"  },
  "In Progress": { color: "#3B8BFF", bg: "rgba(59,139,255,0.12)", border: "rgba(59,139,255,0.3)"  },
  Resolved:      { color: "#22D46B", bg: "rgba(34,212,107,0.12)",  border: "rgba(34,212,107,0.3)"  },
  Closed:        { color: "#8a88a0", bg: "rgba(138,136,160,0.12)", border: "rgba(138,136,160,0.3)" },
};

export const PRIORITY_COLORS: Record<string, string> = {
  Low: "#22D46B",
  Medium: "#F5C542",
  High: "#FF6B4A",
  Critical: "#EF4444",
};

export function getStepIndex(status: TicketStatus): number {
  const map: Record<TicketStatus, number> = {
    Open: 0,
    "In Progress": 2,
    Resolved: 3,
    Closed: 4,
  };
  return map[status] ?? 0;
}

export const MOCK_TICKET: TicketData = {
  id: "PL-2024-05678",
  status: "In Progress",
  subject: "Issue with API rate limits",
  createdAt: "May 22, 2024 at 10:34 AM",
  priority: "Medium",
  category: "API & Integration",
  product: "Postlo API",
  environment: "Production",
  assignedTo: { name: "Alex R.", role: "Senior Support Engineer" },
  lastUpdated: "May 24, 2024, 02:21 PM",
  updates: [
    {
      title: "Ticket Created",
      date: "May 22, 10:34 AM",
      description: "Your ticket has been created successfully.",
      done: true,
    },
    {
      title: "Acknowledged",
      date: "May 22, 11:02 AM",
      description: "We've received your request and our team is reviewing it.",
      done: true,
    },
    {
      title: "In Progress",
      date: "May 23, 09:15 AM",
      description: "Our team is working on a solution. We'll update you soon.",
      done: false,
      active: true,
    },
  ],
};
