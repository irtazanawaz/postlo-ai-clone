import { create } from "zustand";
import { signOutAction } from "@/actions/auth";
import type { AuthUser } from "@/types/auth";

interface AuthStore {
  isReady: boolean;
  user: AuthUser | null;
  setReady: (v: boolean) => void;
  setAuth: (user: AuthUser) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isReady: false,
  user: null,
  setReady: (v) => set({ isReady: v }),
  setAuth: (user) => set({ isReady: true, user }),
  clearAuth: () => {
    signOutAction().catch(() => {});
    set({ isReady: true, user: null });
  },
}));
