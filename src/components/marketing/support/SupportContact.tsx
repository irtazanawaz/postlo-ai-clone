"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import Reveal from "@/components/marketing/Reveal";
import FileUpload from "@/components/ui/FileUpload";
import {
  SUPPORT_QUICK_LINKS,
  SUPPORT_RESPONSE_TIMES,
  SUPPORT_TOPICS,
  timeBadge,
} from "@/lib/landing-constants";

export default function SupportContact() {
  const [priority, setPriority] = useState("🟡 Normal");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    topic: "",
    message: "",
  });
  const [attachments, setAttachments] = useState<File[]>([]);

  const canSubmit = !!(
    form.firstName.trim() &&
    form.email.trim() &&
    form.message.trim()
  );

  function handleSubmit() {
    if (!canSubmit) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      toast.success("Message received! We'll reply within 2 hours.");
    }, 1200);
  }

  return (
    <section id="contact-form" className="px-6 sm:px-16 py-16 sm:py-20">
      <div
        className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8"
        style={{ maxWidth: 1100, margin: "0 auto", alignItems: "start" }}
      >
        {/* FORM */}
        <Reveal>
          <div
            style={{
              background: "var(--color-dark3)",
              border: "1px solid var(--color-border)",
              borderRadius: 24,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "28px 32px",
                borderBottom: "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 600,
                    fontSize: 15,
                    color: "var(--color-off-white)",
                  }}
                >
                  Send us a message
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 400,
                    fontSize: 13,
                    lineHeight: "21px",
                    color: "var(--color-muted)",
                    marginTop: 4,
                  }}
                >
                  We'll respond to every message — usually within 2 hours.
                </p>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: "#22D46B",
                  background: "rgba(34,212,107,0.08)",
                  border: "1px solid rgba(34,212,107,0.15)",
                  padding: "5px 12px",
                  borderRadius: 100,
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    background: "#22D46B",
                    borderRadius: "50%",
                    display: "inline-block",
                  }}
                />{" "}
                Online now
              </div>
            </div>

            {sent ? (
              <div style={{ padding: 48, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 600,
                    fontSize: 15,
                    color: "var(--color-off-white)",
                    marginBottom: 10,
                  }}
                >
                  Message Sent!
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 400,
                    fontSize: 13,
                    lineHeight: "21px",
                    color: "var(--color-muted)",
                  }}
                >
                  Our team will reply within 2 hours.
                </p>
              </div>
            ) : (
              <div style={{ padding: 32 }}>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2"
                  style={{ gap: 16, marginBottom: 16 }}
                >
                  {[
                    ["First Name", "firstName", "Ayesha"],
                    ["Last Name", "lastName", "Khan"],
                  ].map(([label, key, ph]) => (
                    <div key={key}>
                      <label
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          letterSpacing: 0.5,
                          color: "var(--color-muted2)",
                          textTransform: "uppercase",
                          marginBottom: 8,
                          display: "block",
                        }}
                      >
                        {label}
                      </label>
                      <input
                        type="text"
                        placeholder={ph}
                        value={form[key as keyof typeof form]}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, [key]: e.target.value }))
                        }
                        style={{
                          width: "100%",
                          background: "var(--color-dark4)",
                          border: "1px solid var(--color-border)",
                          borderRadius: 12,
                          padding: "13px 16px",
                          color: "var(--color-off-white)",
                          fontFamily: "var(--font-sans)",
                          fontSize: 14,
                          outline: "none",
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      color: "var(--color-muted2)",
                      textTransform: "uppercase",
                      marginBottom: 8,
                      display: "block",
                    }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="ayesha@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    style={{
                      width: "100%",
                      background: "var(--color-dark4)",
                      border: "1px solid var(--color-border)",
                      borderRadius: 12,
                      padding: "13px 16px",
                      color: "var(--color-off-white)",
                      fontFamily: "var(--font-sans)",
                      fontSize: 14,
                      outline: "none",
                    }}
                  />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      color: "var(--color-muted2)",
                      textTransform: "uppercase",
                      marginBottom: 8,
                      display: "block",
                    }}
                  >
                    Topic
                  </label>
                  <select
                    value={form.topic}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, topic: e.target.value }))
                    }
                    style={{
                      width: "100%",
                      background: "var(--color-dark4)",
                      border: "1px solid var(--color-border)",
                      borderRadius: 12,
                      padding: "13px 16px",
                      color: form.topic ? "var(--color-off-white)" : "var(--color-muted)",
                      fontFamily: "var(--font-sans)",
                      fontSize: 14,
                      outline: "none",
                      appearance: "none",
                    }}
                  >
                    <option value="">Select a topic...</option>
                    {SUPPORT_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      color: "var(--color-muted2)",
                      textTransform: "uppercase",
                      marginBottom: 8,
                      display: "block",
                    }}
                  >
                    Priority
                  </label>
                  <div style={{ display: "flex", gap: 8 }}>
                    {["🟢 Low", "🟡 Normal", "🔴 Urgent"].map((p) => (
                      <div
                        key={p}
                        onClick={() => setPriority(p)}
                        style={{
                          flex: 1,
                          padding: 10,
                          background:
                            priority === p
                              ? "color-mix(in srgb,var(--color-purple) 12%,transparent)"
                              : "var(--color-dark4)",
                          border: `1px solid ${priority === p ? "var(--color-purple)" : "var(--color-border)"}`,
                          borderRadius: 10,
                          textAlign: "center",
                          cursor: "pointer",
                          fontSize: 12,
                          fontWeight: 500,
                          color: priority === p ? "var(--color-purple-soft)" : "var(--color-muted2)",
                          transition: "all 0.2s",
                        }}
                      >
                        {p}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      color: "var(--color-muted2)",
                      textTransform: "uppercase",
                      marginBottom: 8,
                      display: "block",
                    }}
                  >
                    Your Message
                  </label>
                  <textarea
                    placeholder="Describe your question or issue in detail. The more context you share, the faster we can help..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    style={{
                      width: "100%",
                      background: "var(--color-dark4)",
                      border: "1px solid var(--color-border)",
                      borderRadius: 12,
                      padding: "13px 16px",
                      color: "var(--color-off-white)",
                      fontFamily: "var(--font-sans)",
                      fontSize: 14,
                      outline: "none",
                      resize: "vertical",
                      minHeight: 120,
                      lineHeight: 1.6,
                    }}
                  />
                </div>

                <div style={{ marginBottom: 24 }}>
                  <FileUpload onChange={setAttachments} />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!canSubmit || sending}
                  style={{
                    width: "100%",
                    background:
                      !canSubmit || sending
                        ? "color-mix(in srgb, var(--color-purple) 40%, transparent)"
                        : "linear-gradient(135deg,var(--color-purple),var(--color-purple-dark))",
                    color: "white",
                    border: "none",
                    padding: 15,
                    borderRadius: 14,
                    fontFamily: "var(--font-sans)",
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: !canSubmit || sending ? "not-allowed" : "pointer",
                    opacity: !canSubmit ? 0.6 : 1,
                    transition: "all 0.3s",
                  }}
                >
                  {sending ? "Sending…" : "Send Message →"}
                </button>
              </div>
            )}
          </div>
        </Reveal>

        {/* SIDEBAR */}
        <Reveal delay={100}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div
              onClick={() =>
                toast("Starting live chat… connecting you to a support agent")
              }
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "16px 18px",
                background:
                  "linear-gradient(135deg,color-mix(in srgb,var(--color-purple) 15%,transparent),rgba(255,107,74,0.08))",
                border: "1px solid color-mix(in srgb,var(--color-purple) 30%,transparent)",
                borderRadius: 14,
                cursor: "pointer",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "var(--color-purple)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "color-mix(in srgb,var(--color-purple) 30%,transparent)";
                (e.currentTarget as HTMLDivElement).style.transform = "";
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  background: "#22D46B",
                  borderRadius: "50%",
                  flexShrink: 0,
                }}
              />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>
                  Live Chat Available
                </div>
                <div style={{ fontSize: 11, color: "var(--color-muted2)", marginTop: 2 }}>
                  3 agents online right now
                </div>
              </div>
              <div style={{ marginLeft: "auto", fontSize: 16 }}>→</div>
            </div>

            <div
              style={{
                background: "var(--color-dark3)",
                border: "1px solid var(--color-border)",
                borderRadius: 20,
                padding: 26,
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "var(--color-off-white)",
                  marginBottom: 16,
                }}
              >
                📖 Popular Help Articles
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {SUPPORT_QUICK_LINKS.map(({ icon, text }) => (
                  <a
                    key={text}
                    href="#"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 14px",
                      background: "var(--color-dark4)",
                      border: "1px solid var(--color-border)",
                      borderRadius: 12,
                      cursor: "pointer",
                      textDecoration: "none",
                      color: "var(--color-off-white)",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor =
                        "color-mix(in srgb,var(--color-purple) 25%,transparent)";
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "color-mix(in srgb,var(--color-purple) 7%,transparent)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor =
                        "var(--color-border)";
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "var(--color-dark4)";
                    }}
                  >
                    <span
                      style={{ fontSize: 18, width: 24, textAlign: "center" }}
                    >
                      {icon}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 600,
                        fontSize: 15,
                        color: "var(--color-off-white)",
                      }}
                    >
                      {text}
                    </span>
                    <span
                      style={{
                        marginLeft: "auto",
                        color: "var(--color-muted)",
                        fontSize: 12,
                      }}
                    >
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div
              style={{
                background: "var(--color-dark3)",
                border: "1px solid var(--color-border)",
                borderRadius: 20,
                padding: 26,
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "var(--color-off-white)",
                  marginBottom: 16,
                }}
              >
                ⏱ Response Times
              </h3>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {SUPPORT_RESPONSE_TIMES.map(({ icon, channel, time, type }) => {
                  const badge = timeBadge(type);
                  return (
                    <div
                      key={channel}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "10px 0",
                        borderBottom: "1px solid var(--color-border)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          fontSize: 13,
                        }}
                      >
                        <span style={{ fontSize: 15 }}>{icon}</span> {channel}
                      </div>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          padding: "3px 10px",
                          borderRadius: 100,
                          background: badge.bg,
                          border: `1px solid ${badge.border}`,
                          color: badge.color,
                        }}
                      >
                        {time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                background: "var(--color-dark3)",
                border: "1px solid var(--color-border)",
                borderRadius: 20,
                padding: 26,
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "var(--color-off-white)",
                  marginBottom: 16,
                }}
              >
                🕐 Support Hours
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                  }}
                >
                  <span style={{ color: "var(--color-muted2)" }}>Monday – Friday</span>
                  <span style={{ fontWeight: 500 }}>
                    9 AM – 10 PM PKT{" "}
                    <span
                      style={{
                        color: "#22D46B",
                        fontSize: 11,
                        fontWeight: 600,
                        background: "rgba(34,212,107,0.1)",
                        padding: "2px 8px",
                        borderRadius: 100,
                        marginLeft: 6,
                      }}
                    >
                      Now open
                    </span>
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                  }}
                >
                  <span style={{ color: "var(--color-muted2)" }}>Saturday</span>
                  <span style={{ fontWeight: 500 }}>10 AM – 6 PM PKT</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                  }}
                >
                  <span style={{ color: "var(--color-muted2)" }}>Sunday</span>
                  <span style={{ color: "var(--color-muted)", fontStyle: "italic" }}>
                    Closed
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 14,
                    paddingTop: 14,
                    borderTop: "1px solid var(--color-border)",
                    fontSize: 12,
                    color: "var(--color-muted2)",
                    lineHeight: 1.6,
                  }}
                >
                  Agency plan customers get{" "}
                  <strong style={{ color: "var(--color-off-white)" }}>
                    24/7 priority support
                  </strong>{" "}
                  with a dedicated account manager.
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
