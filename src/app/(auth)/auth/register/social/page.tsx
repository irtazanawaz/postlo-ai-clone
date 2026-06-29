"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import ThemeLogo from "@/components/ui/ThemeLogo";
import Spinner from "@/components/ui/Spinner";
import { oauthRegisterAction } from "@/actions/auth";
import { useAuthStore } from "@/lib/stores/authStore";
import type { AuthProvider } from "@/types/auth";

function SocialRegisterInner() {
  const router = useRouter();
  const params = useSearchParams();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [error, setError] = useState("");

  const provider = (params.get("provider")?.toUpperCase() ?? "GOOGLE") as AuthProvider;
  const token = params.get("token") ?? "";

  useEffect(() => {
    if (!token) { setError("Invalid registration link."); return; }

    oauthRegisterAction(provider, token)
      .then((result) => {
        if (result.error) {
          toast.error(result.error);
          setError(result.error);
          return;
        }
        if (result.data?.user) {
          setAuth(result.data.user);
          router.push("/overview");
        }
      })
      .catch(() => {
        const msg = "Registration failed. Please try again.";
        toast.error(msg);
        setError(msg);
      });
  }, []);

  if (error) {
    return <p className="font-sans text-[13px] text-red-400 text-center">{error}</p>;
  }

  return (
    <>
      <Spinner size="lg" />
      <p className="font-sans text-[13px] text-muted2 mt-4">Creating your account…</p>
    </>
  );
}

export default function SocialRegisterPage() {
  return (
    <div className="w-full max-w-120 text-center">
      <div className="flex justify-center mb-8 lg:hidden">
        <ThemeLogo height={26} priority />
      </div>
      <Suspense fallback={<Spinner size="lg" />}>
        <SocialRegisterInner />
      </Suspense>
    </div>
  );
}
