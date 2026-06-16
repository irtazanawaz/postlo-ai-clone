import { create } from "zustand";
import { setBackendJwt, clearBackendJwt } from "@/lib/api/axios";
import type { AuthUser } from "@/types/auth";

const JWT_KEY = "postlo_backend_jwt";

interface AuthStore {
  isReady: boolean;
  user: AuthUser | null;
  setReady: (v: boolean) => void;
  setUser: (user: AuthUser | null) => void;
  /** Call after a successful login/register — stores JWT and marks session ready. */
  setAuth: (jwt: string, user: AuthUser) => void;
  /** Call on logout — wipes all local auth state. */
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isReady: false,
  user: null,

  setReady: (v) => set({ isReady: v }),

  setUser: (user) => set({ user }),

  setAuth: (jwt, user) => {
    setBackendJwt(jwt);
    if (typeof window !== "undefined") {
      localStorage.setItem(JWT_KEY, jwt);
    }
    set({ isReady: true, user });
  },

  clearAuth: () => {
    clearBackendJwt();
    if (typeof window !== "undefined") {
      localStorage.removeItem(JWT_KEY);
    }
    set({ isReady: false, user: null });
  },
}));
