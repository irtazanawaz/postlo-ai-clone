"use client";

import { useEffect, useRef } from "react";
import { useAuth } from "@clerk/nextjs";
import {
  setTokenGetter,
  setBackendJwt,
  clearBackendJwt,
  publicClient,
} from "@/lib/api/axios";
import { useAuthStore } from "@/lib/stores/authStore";
import type { AuthTokenResponse } from "@/types/auth";

const KEYS = {
  register: "postlo_auth_registered",
  login: "postlo_auth_logged_in",
  jwt: "postlo_backend_jwt",
} as const;

let registering = false;
let loggingIn = false;

if (typeof window !== "undefined") {
  const jwt = localStorage.getItem(KEYS.jwt);
  if (jwt) setBackendJwt(jwt);
}

export default function AuthSync() {
  const { getToken, isSignedIn } = useAuth();
  const setReady = useAuthStore((s) => s.setReady);
  const getTokenRef = useRef(getToken);
  getTokenRef.current = getToken;

  useEffect(() => {
    setTokenGetter(() => getTokenRef.current());
  }, []);

  useEffect(() => {
    if (!isSignedIn) {
      if (isSignedIn === false) {
        clearBackendJwt();
        setReady(false);
        localStorage.removeItem(KEYS.jwt);
        localStorage.removeItem(KEYS.login);
        localStorage.removeItem(KEYS.register);
        registering = false;
        loggingIn = false;
      }
      return;
    }

    if (!localStorage.getItem(KEYS.register) && !registering) {
      registering = true;
      getToken()
        .then((providerToken) => {
          if (!providerToken) {
            registering = false;
            return;
          }
          return publicClient
            .post("/auth/register", { provider: "CLERK", providerToken })
            .then(() => localStorage.setItem(KEYS.register, "1"));
        })
        .catch((err) => {
          const status = err?.response?.status;
          const msg: string = err?.response?.data?.message ?? "";
          if (status === 400 && msg.toLowerCase().includes("already exists")) {
            localStorage.setItem(KEYS.register, "1");
          } else {
            registering = false;
          }
        });
    }

    if (!localStorage.getItem(KEYS.login) && !loggingIn) {
      loggingIn = true;
      getToken()
        .then((clerkToken) => {
          if (!clerkToken) {
            loggingIn = false;
            return;
          }
          return publicClient.post<AuthTokenResponse>(
            "/auth/clerk-login",
            {},
            { headers: { Authorization: `Bearer ${clerkToken}` } },
          );
        })
        .then((res) => {
          if (!res) return;
          if (res.data?.jwt) {
            setBackendJwt(res.data.jwt);
            localStorage.setItem(KEYS.jwt, res.data.jwt);
          }
          localStorage.setItem(KEYS.login, "1");
          setReady(true);
        })
        .catch(() => {
          loggingIn = false;
        });
    } else if (localStorage.getItem(KEYS.login)) {
      setReady(true);
    }
  }, [isSignedIn, getToken, setReady]);

  return null;
}
