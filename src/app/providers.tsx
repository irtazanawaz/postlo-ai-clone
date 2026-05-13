"use client";

import { SWRConfig, type SWRConfiguration } from "swr";
import { fetcher } from "@/lib/api";
import AuthGate from "@/components/auth/AuthGate";
import AuthSync from "@/components/auth/AuthSync";

const swrConfig: SWRConfiguration = {
  fetcher,
  revalidateOnFocus: false,
  revalidateOnReconnect: true,
  shouldRetryOnError: false,
  dedupingInterval: 60_000,
};

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SWRConfig value={swrConfig}>
      <AuthSync />
      {children}
      <AuthGate />
    </SWRConfig>
  );
}

