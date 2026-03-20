"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function NotFound() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      color: "#F0EEF8",
      fontFamily: "var(--font-sans)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "20px 24px",
      position: "relative",
      overflow: "hidden",
    }}>

      <div style={{ position: "absolute", width: 600, height: 600, left: -100, top: -150, background: "#7B2FFF", opacity: 0.10, filter: "blur(80px)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: 400, height: 400, right: -80, bottom: -100, background: "#FF6B4A", opacity: 0.09, filter: "blur(70px)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: 300, height: 300, left: "50%", top: "50%", transform: "translate(-50%,-50%)", background: "#2FFFDC", opacity: 0.04, filter: "blur(60px)", borderRadius: "50%", pointerEvents: "none" }} />

      <div style={{
        position: "relative",
        zIndex: 1,
        maxWidth: 560,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)",
      }}>

        <div style={{ marginBottom: 48 }}>
          <Link href="/">
            <Image src="/images/Logo.png" alt="Postlo.ai" width={110} height={27} style={{ objectFit: "contain", opacity: 0.85 }} />
          </Link>
        </div>

        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(123,47,255,0.12)",
          border: "1px solid rgba(123,47,255,0.25)",
          borderRadius: 100,
          padding: "6px 18px",
          marginBottom: 32,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#7B2FFF", display: "inline-block" }} />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", color: "#9B6FFF" }}>404 — Page Not Found</span>
        </div>

        <h1 style={{
          fontFamily: "var(--font-hero)",
          fontWeight: 500,
          fontSize: "clamp(3rem,10vw,96px)",
          lineHeight: 1,
          textTransform: "uppercase",
          letterSpacing: "-2px",
          marginBottom: 8,
          background: "linear-gradient(135deg, #F0EEF8 40%, #7B2FFF)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          Oops.
        </h1>

        <p style={{
          fontFamily: "var(--font-hero)",
          fontWeight: 500,
          fontSize: "clamp(1.1rem,3vw,22px)",
          textTransform: "uppercase",
          letterSpacing: "1px",
          color: "#9a98aa",
          marginBottom: 20,
        }}>
          This page doesn't exist
        </p>

        <p style={{ fontSize: 15, lineHeight: "26px", color: "#66647a", marginBottom: 48, maxWidth: 400, margin: "0 auto 48px" }}>
          Looks like you wandered off the feed. Head back home and keep creating.
        </p>

        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" style={{
            background: "linear-gradient(135deg,#7B2FFF,#5B0FDF)",
            color: "white",
            padding: "14px 32px",
            borderRadius: 100,
            fontSize: 14,
            fontWeight: 600,
            textDecoration: "none",
            display: "inline-block",
            letterSpacing: "0.3px",
          }}>
            ← Back to Home
          </Link>
          <Link href="/dashboard" style={{
            background: "transparent",
            color: "#F0EEF8",
            padding: "14px 32px",
            borderRadius: 100,
            fontSize: 14,
            fontWeight: 500,
            textDecoration: "none",
            border: "1px solid rgba(255,255,255,0.07)",
            display: "inline-block",
          }}>
            Go to Dashboard
          </Link>
        </div>

        <p style={{ marginTop: 64, fontSize: 12, color: "#44424f" }}>
          © {new Date().getFullYear()} Postlo.ai — All rights reserved
        </p>
      </div>
    </div>
  );
}
