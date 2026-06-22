"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import ThemeLogo from "@/components/ui/ThemeLogo";
import Spinner from "@/components/ui/Spinner";
import { activateAccountAction } from "@/actions/auth";
import { useAuthStore } from "@/lib/stores/authStore";

export default function ActivateTokenPage() {
  const router = useRouter();
  const { token } = useParams<{ token: string }>();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    activateAccountAction(token).then((result) => {
      if (result.error) { setStatus("error"); return; }
      setStatus("success");
      if (result.data?.user) {
        setAuth(result.data.user);
        setTimeout(() => router.push("/overview"), 1500);
      } else {
        setTimeout(() => router.push("/sign-in"), 1500);
      }
    });
  }, [token]);

  return (
    <div className="w-full max-w-120 text-center">
      <div className="flex justify-center mb-8 lg:hidden">
        <ThemeLogo height={26} priority />
      </div>

      {status === "loading" && (
        <div className="flex flex-col items-center">
          <Spinner size="lg" />
          <p className="font-sans text-[13px] text-muted2 mt-4">
            Activating your account…
          </p>
        </div>
      )}

      {status === "success" && (
        <>
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1
            className="mb-2 font-medium text-off-white"
            style={{ fontFamily: "var(--font-hero)", fontSize: 22 }}
          >
            Account Activated!
          </h1>
          <p className="font-sans text-[13px] text-muted2">
            Redirecting you to your dashboard…
          </p>
        </>
      )}

      {status === "error" && (
        <>
          <h1
            className="mb-2 font-medium text-off-white"
            style={{ fontFamily: "var(--font-hero)", fontSize: 22 }}
          >
            Activation Failed
          </h1>
          <p className="font-sans text-[13px] text-muted2 mb-6">
            This link is invalid or has already been used.
          </p>
          <Link
            href="/sign-up"
            className="font-sans text-[13px] font-semibold text-off-white hover:opacity-80 transition-opacity"
          >
            Back to Sign Up
          </Link>
        </>
      )}
    </div>
  );
}
