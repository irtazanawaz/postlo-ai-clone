"use client";

import Image from "next/image";
import { useAuth } from "@clerk/nextjs";
import { useAuthStore } from "@/lib/stores/authStore";
import Spinner from "@/components/ui/Spinner";

export default function AuthGate() {
  const { isLoaded, isSignedIn } = useAuth();
  const isReady = useAuthStore((s) => s.isReady);
  const show = !isLoaded || (isLoaded && isSignedIn && !isReady);

  return (
    <div
      className="fixed inset-0 z-9999 flex flex-col items-center justify-center gap-4 pointer-events-none"
      style={{
        background: "#0D0D17",
        opacity: show ? 1 : 0,
        transition: "opacity 0.35s ease",
        pointerEvents: show ? "all" : "none",
      }}
    >
      <Image src="/images/Logo.png" alt="Postlo" width={140} height={30} priority className="object-contain" />
      <Spinner size="lg" />
    </div>
  );
}
