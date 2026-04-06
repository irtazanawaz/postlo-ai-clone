import { create } from "zustand";

export type ConnectStatus = "idle" | "connecting" | "success" | "error";

interface SocialStore {
  status: Record<string, ConnectStatus>; // keyed by provider
  setStatus: (provider: string, status: ConnectStatus) => void;
  reset: (provider: string) => void;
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
