import { create } from "zustand";

interface AuthStore {
  isReady: boolean;
  setReady: (v: boolean) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isReady: false,
  setReady: (v) => set({ isReady: v }),
}));
