"use client";

import ThemeLogo from "@/components/ui/ThemeLogo";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/stores/authStore";
import Spinner from "@/components/ui/Spinner";

const PUBLIC_PREFIXES = [
  "/",
  "/how-it-works",
  "/pricing",
  "/privacy",
  "/terms",
  "/support",
  "/sign-in",
  "/sign-up",
  "/forgot-password",
  "/auth",
  "/blogs",
  "/studio",
];

function isPublicRoute(pathname: string) {
  return PUBLIC_PREFIXES.some((p) =>
    p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(p + "/"),
  );
}

export default function AuthGate() {
  const isReady = useAuthStore((s) => s.isReady);
  const pathname = usePathname();
  const show = !isPublicRoute(pathname) && !isReady;

  return (
    <div
      className="fixed inset-0 z-9999 flex flex-col items-center justify-center gap-4"
      style={{
        background: "var(--color-dark)",
        opacity: show ? 1 : 0,
        transition: show ? "none" : "opacity 0.35s ease",
        pointerEvents: show ? "all" : "none",
      }}
    >
      <ThemeLogo alt="Postlo" height={30} priority />
      <Spinner size="lg" />
    </div>
  );
}
