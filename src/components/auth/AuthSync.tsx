"use client";

import { useEffect } from "react";
import { useSWRConfig } from "swr";
import { getCurrentUserAction } from "@/actions/auth";
import { useAuthStore } from "@/lib/stores/authStore";

export default function AuthSync() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const isReady = useAuthStore((s) => s.isReady);
  const { mutate: globalMutate } = useSWRConfig();

  useEffect(() => {
    if (isReady) return;
    getCurrentUserAction().then((result) => {
      if (result.data?.user) {
        setAuth(result.data.user);
        globalMutate(() => true);
      } else {
        clearAuth();
      }
    });
  }, []);

  return null;
}
