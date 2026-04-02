"use client";

import { SWRConfig, type SWRConfiguration } from "swr";
import { swrFetcher } from "@/lib/api";

const swrConfig: SWRConfiguration = {
  fetcher: swrFetcher,
  revalidateOnFocus: false,
  shouldRetryOnError: false,
};

export default function Providers({ children }: { children: React.ReactNode }) {
  return <SWRConfig value={swrConfig}>{children}</SWRConfig>;
}

