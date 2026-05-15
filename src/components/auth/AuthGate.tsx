"use client";

import Image from "next/image";
import { useAuth } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/stores/authStore";
import Spinner from "@/components/ui/Spinner";

// Must stay in sync with middleware.ts public routes
const PUBLIC_PREFIXES = [
  "/",
  "/how-it-works",
  "/pricing",
  "/privacy",
  "/terms",
  "/support",
  "/sign-in",
  "/sign-up",
];

function isPublicRoute(pathname: string) {
  return PUBLIC_PREFIXES.some((p) =>
    p === "/"
      ? pathname === "/"
      : pathname === p || pathname.startsWith(p + "/"),
  );
}

export default function AuthGate() {
  const { isLoaded, isSignedIn } = useAuth();
  const isReady = useAuthStore((s) => s.isReady);
  const pathname = usePathname();
  const show = !isPublicRoute(pathname) && !(isLoaded && isSignedIn && isReady);

  return (
    <div
      className="fixed inset-0 z-9999 flex flex-col items-center justify-center gap-4 pointer-events-none"
      style={{
        background: "var(--color-dark)",
        opacity: show ? 1 : 0,
        transition: show ? "none" : "opacity 0.35s ease",
        pointerEvents: show ? "all" : "none",
      }}
    >
      <Image
        src="/images/Logo.png"
        alt="Postlo"
        width={140}
        height={30}
        priority
        className="object-contain"
      />
      <Spinner size="lg" />
    </div>
  );
}
