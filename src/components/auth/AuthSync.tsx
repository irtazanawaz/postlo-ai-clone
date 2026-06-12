"use client";

import { useEffect, useRef } from "react";
import { useAuth } from "@clerk/nextjs";
import { useSWRConfig } from "swr";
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
  if (jwt) {
    setBackendJwt(jwt);
    document.cookie = `postlo_backend_jwt=${jwt}; path=/; max-age=${30 * 24 * 60 * 60}; SameSite=Lax`;
  }
}

export default function AuthSync() {
  const { getToken, isSignedIn } = useAuth();
  const setReady = useAuthStore((s) => s.setReady);
  const { mutate: globalMutate } = useSWRConfig();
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
        document.cookie = "postlo_backend_jwt=; path=/; max-age=0; SameSite=Lax";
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
        .catch(() => {
          registering = false;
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
            document.cookie = `postlo_backend_jwt=${res.data.jwt}; path=/; max-age=${30 * 24 * 60 * 60}; SameSite=Lax`;
          }
          localStorage.setItem(KEYS.login, "1");
          setReady(true);
          globalMutate(() => true);
        })
        .catch(() => {
          loggingIn = false;
        });
    } else if (localStorage.getItem(KEYS.login)) {
      setReady(true);
    }
  }, [isSignedIn, getToken, setReady, globalMutate]);

  return null;
}
