"use client";

import { useState } from "react";
import {
  FaInstagram,
  FaTiktok,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { PenLine, CalendarDays } from "lucide-react";
import { FiLink } from "react-icons/fi";
import Reveal from "@/components/marketing/Reveal";
import { HOW_IT_WORKS_FEATURES } from "@/lib/landing-constants";
import {
  PostWriterMockup,
  ImageGenMockup,
  VideoGenMockup,
  TitleBar,
  mockupShell,
} from "@/components/marketing/home/AIStudio";

export function PlatformsVisual() {
  const platforms = [
    { Icon: FaInstagram, name: "Instagram", on: true },
    { Icon: FaTiktok, name: "TikTok", on: true },
    { Icon: FaXTwitter, name: "Twitter", on: true },
    { Icon: FaLinkedin, name: "LinkedIn", on: true },
    { Icon: FaFacebook, name: "Facebook", on: true },
    { Icon: FaYoutube, name: "YouTube", on: false },
  ];
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <div
      style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}
    >
      {platforms.map(({ Icon, name, on }) => (
        <div
          key={name}
          onMouseEnter={() => setHovered(name)}
          onMouseLeave={() => setHovered(null)}
          style={{
            background: hovered === name ? "color-mix(in srgb, var(--color-primary) 8%, transparent)" : "var(--color-dark4)",
            border: `1px solid ${hovered === name ? "color-mix(in srgb, var(--color-primary) 30%, transparent)" : "var(--color-border)"}`,
            borderRadius: 16,
            padding: "20px 12px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            transition: "all 0.3s",
            cursor: "default",
            transform: hovered === name ? "translateY(-2px)" : "none",
          }}
        >
          <Icon
            size={34}
            color={hovered === name ? "var(--color-primary-soft)" : "var(--color-off-white)"}
            style={{ transition: "color 0.3s" }}
          />
          <span style={{ fontSize: 12, fontWeight: 500, color: "var(--color-off-white)" }}>
            {name}
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              padding: "3px 12px",
              borderRadius: 100,
              background: on
                ? "rgba(34,212,107,0.12)"
                : "var(--color-border)",
              color: on ? "#22D46B" : "var(--color-muted)",
              border: `1px solid ${on ? "rgba(34,212,107,0.2)" : "var(--color-input-border)"}`,
            }}
          >
            {on ? "Live" : "Connect"}
          </span>
        </div>
      ))}
    </div>
  );
}

function ComposeVisual() {
  return (
    <div
      style={{
        background: "var(--color-dark4)",
        borderRadius: 14,
        border: "1px solid var(--color-border)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "14px 18px",
          borderBottom: "1px solid var(--color-border)",
          display: "flex",
          gap: 6,
        }}
      >
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
          <div
            key={c}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: c,
            }}
          />
        ))}
      </div>
      <div style={{ padding: 18 }}>
        <div
          style={{
            fontSize: 13,
            color: "var(--color-off-white)",
            lineHeight: 1.6,
            marginBottom: 14,
          }}
        >
          🔥 Behind the scenes of my biggest video yet. Everything creators
          don&apos;t show you... Drop a 🎬 if you want it!
        </div>
        <div
          style={{
            width: "100%",
            height: 90,
            background:
              "linear-gradient(135deg,color-mix(in srgb,var(--color-primary) 25%,transparent),rgba(255,107,74,0.2))",
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            marginBottom: 14,
          }}
        >
          🎬
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {[
            ["📸 Insta", true],
            ["🎵 TikTok", true],
            ["💼 LinkedIn", true],
            ["𝕏 Twitter", false],
          ].map(([label, on]) => (
            <span
              key={label as string}
              style={{
                padding: "3px 10px",
                borderRadius: 100,
                fontSize: 10,
                fontWeight: 600,
                background: on ? "var(--color-primary)" : "var(--color-dark3)",
                color: on ? "white" : "var(--color-muted)",
                border: on ? "none" : "1px solid var(--color-border)",
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScheduleVisual() {
  const items = [
    {
      time: "9:00 AM",
      title: "Morning motivation reel 🌅",
      icons: ["📸", "🎵"],
      live: true,
    },
    {
      time: "12:30 PM",
      title: "Tutorial carousel drop 🛠️",
      icons: ["📸", "💼"],
      live: false,
    },
    {
      time: "6:00 PM",
      title: "Behind the scenes video 🎬",
      icons: ["📸", "🎵", "💼", "👥"],
      live: false,
    },
    {
      time: "9:00 PM",
      title: "Community Q&A thread 💬",
      icons: ["𝕏", "💼"],
      live: false,
    },
  ];
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {items.map(({ time, title, icons, live }) => (
        <div
          key={time}
          onMouseEnter={() => setHovered(time)}
          onMouseLeave={() => setHovered(null)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            background: "var(--color-dark4)",
            border: `1px solid ${hovered === time ? "color-mix(in srgb, var(--color-primary) 20%, transparent)" : "var(--color-border)"}`,
            borderRadius: 12,
            padding: "14px 16px",
            transition: "all 0.3s",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-hero)",
              fontSize: 13,
              fontWeight: 700,
              color: "var(--color-muted2)",
              minWidth: 60,
            }}
          >
            {time}
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 3 }}>
              {title}
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              {icons.map((ic) => (
                <span key={ic} style={{ fontSize: 12 }}>
                  {ic}
                </span>
              ))}
            </div>
          </div>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              padding: "3px 8px",
              borderRadius: 100,
              background: live
                ? "rgba(34,212,107,0.12)"
                : "color-mix(in srgb, var(--color-primary) 15%, transparent)",
              color: live ? "#22D46B" : "var(--color-primary-soft)",
            }}
          >
            {live ? "● Live" : "Scheduled"}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function HowItWorksFeatures() {
  return (
    <section className="px-6 sm:px-16 py-16 sm:py-24">
      <div className="max-w-330 mx-auto">
        <Reveal>
          <div
            className="flex flex-col justify-center items-center text-center gap-6 lg:gap-0"
            style={{ marginBottom: 60 }}
          >
            <div>
              <p className="text-[11px] font-semibold leading-3.5 tracking-[2.5px] uppercase text-coral mb-3.5">
                Features In Depth
              </p>
              <h2
                className="text-[24px] md:text-[36px] lg:text-[52px] max-w-275 mx-auto leading-tight lg:leading-15.75"
                style={{
                  fontFamily: "var(--font-hero)",
                  fontWeight: 500,
                  textTransform: "uppercase",
                  letterSpacing: 0,
                  color: "var(--color-off-white)",
                }}
              >
                Everything Built for the Modern Content Workflow
              </h2>
            </div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: 16,
                lineHeight: "27px",
                color: "var(--color-muted2)",
                maxWidth: 560,
              }}
            >
              Every feature in Postlo is designed to support how creators,
              personal brands, and teams plan, create, publish, and optimize
              content.
            </p>
          </div>
        </Reveal>

        {HOW_IT_WORKS_FEATURES.map(
          ({
            num,
            label,
            badge,
            badgeColor,
            title,
            desc,
            bullets,
            reverse,
            visual,
          }) => (
            <Reveal key={num}>
              <div
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16"
                style={{ alignItems: "center", marginBottom: 64 }}
              >
                <div>
                  {visual === "post-writer" ||
                    visual === "image-gen" ||
                    visual === "video-gen" ? (
                    visual === "post-writer" ? (
                      <PostWriterMockup />
                    ) : visual === "image-gen" ? (
                      <ImageGenMockup />
                    ) : (
                      <VideoGenMockup />
                    )
                  ) : (
                    <div style={mockupShell}>
                      <TitleBar
                        label={
                          visual === "platforms"
                            ? "Connected Platforms"
                            : visual === "compose"
                              ? "Post Composer"
                              : "Scheduled Queue — Today"
                        }
                        icon={
                          visual === "platforms"
                            ? FiLink
                            : visual === "compose"
                              ? PenLine
                              : CalendarDays
                        }
                        gradient={
                          visual === "platforms"
                            ? "linear-gradient(90deg,var(--color-primary),#FF6B4A)"
                            : visual === "compose"
                              ? "linear-gradient(90deg,var(--color-primary),var(--color-primary-soft))"
                              : "linear-gradient(90deg,#22D46B,#3B8BFF)"
                        }
                      />
                      <div style={{ padding: 24 }}>
                        {visual === "platforms" && <PlatformsVisual />}
                        {visual === "compose" && <ComposeVisual />}
                        {visual === "schedule" && <ScheduleVisual />}
                      </div>
                    </div>
                  )}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-hero)",
                      fontSize: 80,
                      fontWeight: 800,
                      letterSpacing: -4,
                      lineHeight: 1,
                      color: "var(--color-dark4)",
                      marginBottom: 4,
                      userSelect: "none",
                    }}
                  >
                    {num}
                  </div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 11,
                      fontWeight: 600,
                      padding: "4px 12px",
                      borderRadius: 100,
                      marginBottom: 12,
                      background:
                        badgeColor === "purple"
                          ? "color-mix(in srgb, var(--color-primary) 15%, transparent)"
                          : badgeColor === "orange"
                            ? "rgba(255,107,74,0.15)"
                            : badgeColor === "blue"
                              ? "rgba(59,139,255,0.15)"
                              : badgeColor === "teal"
                                ? "rgba(0,212,200,0.12)"
                                : "rgba(34,212,107,0.1)",
                      border: `1px solid ${badgeColor === "purple" ? "color-mix(in srgb, var(--color-primary) 30%, transparent)" : badgeColor === "orange" ? "rgba(255,107,74,0.3)" : badgeColor === "blue" ? "rgba(59,139,255,0.3)" : badgeColor === "teal" ? "rgba(0,212,200,0.25)" : "rgba(34,212,107,0.2)"}`,
                      color:
                        badgeColor === "purple"
                          ? "var(--color-primary-soft)"
                          : badgeColor === "orange"
                            ? "#FF9A7A"
                            : badgeColor === "blue"
                              ? "#90BCFF"
                              : badgeColor === "teal"
                                ? "#00D4C8"
                                : "#22D46B",
                    }}
                  >
                    <span>{badgeColor === "green" ? "✓" : "✦"}</span> {badge}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 600,
                      fontSize: 11,
                      lineHeight: "14px",
                      letterSpacing: "2.5px",
                      textTransform: "uppercase",
                      color: "#ff6b4a",
                      marginBottom: 14,
                    }}
                  >
                    {label}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-hero)",
                      fontWeight: 500,
                      textTransform: "uppercase",
                      letterSpacing: 0,
                      fontSize: 36,
                      lineHeight: 1.1,
                      marginBottom: 16,
                    }}
                  >
                    {title}
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 300,
                      fontSize: 16,
                      lineHeight: "27px",
                      color: "var(--color-muted2)",
                      marginBottom: 24,
                    }}
                  >
                    {desc}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    {bullets.map((b) => (
                      <div
                        key={b}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                          fontFamily: "var(--font-sans)",
                          fontWeight: 400,
                          fontSize: 14,
                          color: "var(--color-muted2)",
                        }}
                      >
                        <span
                          style={{
                            color: "#22D46B",
                            flexShrink: 0,
                            marginTop: 2,
                          }}
                        >
                          ✓
                        </span>{" "}
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ),
        )}
      </div>
    </section>
  );
}
