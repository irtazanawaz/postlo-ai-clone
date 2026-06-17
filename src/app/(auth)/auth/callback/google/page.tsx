"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ThemeLogo from "@/components/ui/ThemeLogo";
import Spinner from "@/components/ui/Spinner";
import apiClient, {
  publicClient,
  extractAndSetAuthCookie,
} from "@/lib/api/axios";
import { useAuthStore } from "@/lib/stores/authStore";
import type { AuthUser } from "@/types/auth";

function GoogleCallbackInner() {
  const router = useRouter();
  const params = useSearchParams();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [error, setError] = useState("");

  useEffect(() => {
    const code = params.get("code");
    if (!code) { setError("Missing authorization code."); return; }

    publicClient
      .post<{ token?: string }>("/auth/oauth/google/exists", { code })
      .then(async (res) => {
        if (res.data.token) {
          router.push(
            `/auth/register/social?provider=google&token=${res.data.token}`,
          );
          return;
        }
        extractAndSetAuthCookie(res.headers);
        const userRes = await apiClient.get<AuthUser>("/users/self");
        setAuth(userRes.data);
        router.push("/overview");
      })
      .catch(() => setError("Google sign-in failed. Please try again."));
  }, []);

  if (error) {
    return (
      <p className="font-sans text-[13px] text-red-400 text-center">{error}</p>
    );
  }

  return (
    <>
      <Spinner size="lg" />
      <p className="font-sans text-[13px] text-muted2 mt-4">
        Signing you in with Google…
      </p>
    </>
  );
}

export default function GoogleCallbackPage() {
  return (
    <div className="w-full max-w-120 text-center">
      <div className="flex justify-center mb-8 lg:hidden">
        <ThemeLogo height={26} priority />
      </div>
      <Suspense fallback={<Spinner size="lg" />}>
        <GoogleCallbackInner />
      </Suspense>
    </div>
  );
}
