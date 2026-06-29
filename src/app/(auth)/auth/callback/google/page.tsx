"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ThemeLogo from "@/components/ui/ThemeLogo";
import Spinner from "@/components/ui/Spinner";
import { oauthCallbackAction } from "@/actions/auth";
import { useAuthStore } from "@/lib/stores/authStore";

const usedCodes = new Set<string>();

function GoogleCallbackInner() {
  const router = useRouter();
  const params = useSearchParams();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [error, setError] = useState("");

  useEffect(() => {
    const code = params.get("code");
    if (!code || usedCodes.has(code)) return;
    usedCodes.add(code);
    if (!code) { setError("Missing authorization code."); return; }

    oauthCallbackAction("google", code)
      .then((result) => {
        if (result.error) { setError(result.error); return; }
        if (result.data?.registrationToken) {
          router.push(`/auth/register/social?provider=google&token=${result.data.registrationToken}`);
          return;
        }
        if (result.data?.user) {
          setAuth(result.data.user);
          router.push("/overview");
        }
      })
      .catch(() => setError("Google sign-in failed. Please try again."));
  }, []);

  if (error) {
    return <p className="font-sans text-[13px] text-red-400 text-center">{error}</p>;
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <Spinner size="lg" />
      <p className="font-sans text-[13px] text-muted2">Signing you in with Google…</p>
    </div>
  );
}

export default function GoogleCallbackPage() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="flex justify-center mb-8 lg:hidden">
        <ThemeLogo height={26} priority />
      </div>
      <Suspense fallback={<div className="flex flex-col items-center gap-4"><Spinner size="lg" /></div>}>
        <GoogleCallbackInner />
      </Suspense>
    </div>
  );
}
