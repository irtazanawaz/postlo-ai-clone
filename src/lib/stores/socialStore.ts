import { create } from "zustand";
import type { SocialProviderIdentifier } from "@/lib/api";

export type ConnectStatus = "idle" | "connecting" | "success" | "error";

interface SocialStore {
  status: Record<SocialProviderIdentifier, ConnectStatus>;
  setStatus: (
    provider: SocialProviderIdentifier,
    status: ConnectStatus,
  ) => void;
  reset: (provider: SocialProviderIdentifier) => void;
}

export const useSocialStore = create<SocialStore>((set) => ({
  status: {},
  setStatus: (provider, status) =>
    set((s) => ({ status: { ...s.status, [provider]: status } })),
  reset: (provider) =>
    set((s) => {
      const next = { ...s.status };
      delete next[provider];
      return { status: next };
    }),
}));
