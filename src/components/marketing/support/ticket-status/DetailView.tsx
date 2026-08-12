"use client";

import { ArrowLeft, Ticket, CheckCircle2, Circle, Clock } from "lucide-react";
import Reveal from "@/components/marketing/Reveal";
import {
  type TicketData,
  TIMELINE_STEPS,
  STATUS_STYLES,
  PRIORITY_COLORS,
  getStepIndex,
} from "@/types/support";

function Timeline({ status }: { status: TicketData["status"] }) {
  const stepIndex = getStepIndex(status);

  return (
    <div>
      <div className="flex items-center mb-2">
        {TIMELINE_STEPS.map((step, i) => {
          const done = i < stepIndex;
          const active = i === stepIndex;
          const isLast = i === TIMELINE_STEPS.length - 1;
          return (
            <div key={step} className="flex items-center" style={{ flex: isLast ? "none" : 1 }}>
              <div
                className="flex items-center justify-center rounded-full shrink-0"
                style={{
                  width: 28,
                  height: 28,
                  background: done
                    ? "var(--color-primary)"
                    : active
                      ? "var(--color-dark3)"
                      : "var(--color-dark4)",
                  border: active
                    ? "2px solid var(--color-primary)"
                    : done
                      ? "none"
                      : "2px solid var(--color-border2)",
                }}
              >
                {done ? (
                  <CheckCircle2 size={14} color="var(--color-on-primary)" />
                ) : active ? (
                  <Circle size={10} color="var(--color-primary-soft)" fill="var(--color-primary-soft)" />
                ) : (
                  <Circle size={10} color="var(--color-border2)" />
                )}
              </div>
              {!isLast && (
                <div
                  className="flex-1 mx-1"
                  style={{
                    height: 2,
                    background: done ? "var(--color-primary)" : "var(--color-border2)",
                    transition: "background 0.3s",
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="flex">
        {TIMELINE_STEPS.map((step, i) => {
          const done = i < stepIndex;
          const active = i === stepIndex;
          const isLast = i === TIMELINE_STEPS.length - 1;
          return (
            <div key={step} style={{ flex: isLast ? "none" : 1 }}>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 11,
                  fontWeight: 600,
                  color: done || active ? "var(--color-off-white)" : "var(--color-muted)",
                  whiteSpace: "nowrap",
                }}
              >
                {step}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function UpdatesList({ updates }: { updates: TicketData["updates"] }) {
  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--color-dark3)", border: "1px solid var(--color-border2)" }}
    >
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 14,
          fontWeight: 700,
          color: "var(--color-primary-soft)",
          marginBottom: 16,
        }}
      >
        Updates
      </p>

      <div className="flex flex-col gap-4">
        {updates.map((u, i) => (
          <div key={i} className="relative flex gap-3">
            <div className="shrink-0 flex items-start justify-center" style={{ width: 22, paddingTop: 2 }}>
              <div
                className="flex items-center justify-center rounded-full shrink-0"
                style={{
                  width: 22,
                  height: 22,
                  background: u.done
                    ? "var(--color-primary)"
                    : u.active
                      ? "transparent"
                      : "var(--color-dark4)",
                  border: u.active ? "2px solid var(--color-primary)" : "none",
                }}
              >
                {u.done ? (
                  <CheckCircle2 size={12} color="var(--color-on-primary)" />
                ) : u.active ? (
                  <Clock size={10} color="var(--color-primary-soft)" />
                ) : (
                  <Circle size={10} color="var(--color-border2)" />
                )}
              </div>
            </div>
            {i < updates.length - 1 && (
              <div
                style={{
                  position: "absolute",
                  left: 10,
                  top: 26,
                  bottom: -16,
                  width: 1,
                  background: "var(--color-border2)",
                }}
              />
            )}

            <div className="pb-2 flex-1 min-w-0">
              <div className="flex items-center justify-between gap-4">
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--color-off-white)",
                  }}
                >
                  {u.title}
                </p>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 11,
                    color: "var(--color-muted)",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  {u.date}
                </span>
              </div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 12,
                  color: "var(--color-muted2)",
                  marginTop: 3,
                  lineHeight: 1.5,
                }}
              >
                {u.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TicketDetails({ ticket }: { ticket: TicketData }) {
  const statusStyle = STATUS_STYLES[ticket.status];

  const rows = [
    { label: "Status",       value: ticket.status,                     type: "status"   as const },
    { label: "Priority",     value: ticket.priority,                   type: "priority" as const },
    { label: "Category",     value: ticket.category,                   type: "text"     as const },
    { label: "Product",      value: ticket.product,                    type: "text"     as const },
    { label: "Environment",  value: ticket.environment,                type: "text"     as const },
    { label: "Assigned To",  value: ticket.assignedTo.name,            type: "text"     as const, sub: ticket.assignedTo.role },
    { label: "Last Updated", value: ticket.lastUpdated,                type: "text"     as const },
  ];

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--color-dark3)", border: "1px solid var(--color-border2)" }}
    >
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 14,
          fontWeight: 700,
          color: "var(--color-off-white)",
          marginBottom: 16,
        }}
      >
        Ticket Details
      </p>

      <div className="flex flex-col gap-3.5">
        {rows.map(({ label, value, type, sub }) => (
          <div key={label} className="flex items-start justify-between gap-3">
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 12,
                color: "var(--color-muted)",
                flexShrink: 0,
              }}
            >
              {label}
            </span>

            <div className="text-right">
              {type === "status" && (
                <span
                  className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                  style={{
                    background: statusStyle.bg,
                    color: statusStyle.color,
                    border: `1px solid ${statusStyle.border}`,
                  }}
                >
                  {value}
                </span>
              )}
              {type === "priority" && (
                <div className="flex items-center gap-1.5 justify-end">
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: PRIORITY_COLORS[value] ?? "#8a88a0",
                      display: "inline-block",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--color-off-white)",
                    }}
                  >
                    {value}
                  </span>
                </div>
              )}
              {type === "text" && (
                <>
                  <span
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--color-off-white)",
                    }}
                  >
                    {value}
                  </span>
                  {sub && (
                    <p
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 11,
                        color: "var(--color-muted)",
                      }}
                    >
                      {sub}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface DetailViewProps {
  ticket: TicketData;
  onBack: () => void;
}

export default function DetailView({ ticket, onBack }: DetailViewProps) {
  const statusStyle = STATUS_STYLES[ticket.status];

  return (
    <Reveal>
      <div style={{ maxWidth: 900, margin: "0 auto", width: "100%", padding: "0 16px" }}>
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 mb-6 cursor-pointer transition-opacity hover:opacity-70"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            color: "var(--color-muted3)",
            background: "none",
            border: "none",
          }}
        >
          <ArrowLeft size={14} /> Back to Support
        </button>

        <div
          className="rounded-2xl p-5 mb-4"
          style={{ background: "var(--color-dark3)", border: "1px solid var(--color-border2)" }}
        >
          <div className="flex items-start gap-4 mb-5">
            <div
              className="flex items-center justify-center rounded-xl shrink-0"
              style={{
                width: 48,
                height: 48,
                background: "color-mix(in srgb,var(--color-primary) 15%,transparent)",
                border: "1px solid color-mix(in srgb,var(--color-primary) 30%,transparent)",
              }}
            >
              <Ticket size={22} style={{ color: "var(--color-primary-soft)" }} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 17,
                    fontWeight: 700,
                    color: "var(--color-off-white)",
                  }}
                >
                  Ticket #{ticket.id}
                </span>
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                  style={{
                    background: statusStyle.bg,
                    color: statusStyle.color,
                    border: `1px solid ${statusStyle.border}`,
                  }}
                >
                  {ticket.status}
                </span>
              </div>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--color-muted2)" }}>
                {ticket.subject}
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "var(--color-muted)", marginTop: 3 }}>
                Created on {ticket.createdAt}
              </p>
            </div>
          </div>

          <Timeline status={ticket.status} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-4">
          <UpdatesList updates={ticket.updates} />
          <TicketDetails ticket={ticket} />
        </div>
      </div>
    </Reveal>
  );
}
