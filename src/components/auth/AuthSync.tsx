"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { setTokenGetter, setBackendJwt, clearBackendJwt, publicClient } from "@/lib/api/axios";
import { useAuthStore } from "@/lib/stores/authStore";

const REGISTER_KEY = "postlo_auth_registered";
const LOGIN_KEY = "postlo_auth_logged_in";
const JWT_STORAGE_KEY = "postlo_backend_jwt";

let registering = false;
let loggingIn = false;

if (typeof window !== "undefined") {
  const persisted = localStorage.getItem(JWT_STORAGE_KEY);
  if (persisted) setBackendJwt(persisted);
}

export default function AuthSync() {
  const { getToken, isSignedIn } = useAuth();
  const setReady = useAuthStore((s) => s.setReady);

  setTokenGetter(() => getToken());

  useEffect(() => {
    if (!isSignedIn) {
      if (isSignedIn === false) {
        clearBackendJwt();
        setReady(false);
        localStorage.removeItem(JWT_STORAGE_KEY);
        localStorage.removeItem(LOGIN_KEY);
      }
      return;
    }

    if (!localStorage.getItem(REGISTER_KEY) && !registering) {
      registering = true;
      getToken()
        .then((providerToken) => {
          if (!providerToken) { registering = false; return; }
          return publicClient
            .post("/auth/register", { provider: "CLERK", providerToken })
            .then(() => localStorage.setItem(REGISTER_KEY, "1"));
        })
        .catch(() => { registering = false; });
    }

    if (!localStorage.getItem(LOGIN_KEY) && !loggingIn) {
      loggingIn = true;
      getToken()
        .then((clerkToken) => {
          if (!clerkToken) { loggingIn = false; return; }
          return publicClient.post<{ login: boolean; jwt: string }>(
            "/auth/clerk-login",
            {},
            { headers: { Authorization: `Bearer ${clerkToken}` } }
          );
        })
        .then((res) => {
          if (!res) return;
          if (res.data?.jwt) {
            setBackendJwt(res.data.jwt);
            localStorage.setItem(JWT_STORAGE_KEY, res.data.jwt);
          }
          localStorage.setItem(LOGIN_KEY, "1");
          setReady(true);
        })
        .catch(() => { loggingIn = false; });
    } else if (localStorage.getItem(LOGIN_KEY)) {
      setReady(true);
    }
  }, [isSignedIn, getToken, setReady]);

  return null;
}
