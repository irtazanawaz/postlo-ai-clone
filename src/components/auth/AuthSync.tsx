"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { setTokenGetter, setBackendJwt, clearBackendJwt, publicClient } from "@/lib/api/axios";
import { apiRequest } from "@/lib/api";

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

  setTokenGetter(() => getToken());

  useEffect(() => {
    if (!isSignedIn) {
      if (isSignedIn === false) {
        clearBackendJwt();
        localStorage.removeItem(JWT_STORAGE_KEY);
        localStorage.removeItem(LOGIN_KEY);
      }
      return;
    }

    // Register
    if (!localStorage.getItem(REGISTER_KEY) && !registering) {
      registering = true;
      getToken()
        .then((providerToken) => {
          if (!providerToken) {
            registering = false;
            return;
          }
          return publicClient
            .post("/auth/register", { provider: "CLERK", providerToken })
            .then(() => localStorage.setItem(REGISTER_KEY, "1"));
        })
        .catch(() => { registering = false; });
    }

    if (!localStorage.getItem(LOGIN_KEY) && !loggingIn) {
      loggingIn = true;
      apiRequest<{ login: boolean; jwt: string }>({ url: "/auth/clerk-login", method: "POST" })
        .then((data) => {
          if (data?.jwt) {
            setBackendJwt(data.jwt);
            localStorage.setItem(JWT_STORAGE_KEY, data.jwt);
          }
          localStorage.setItem(LOGIN_KEY, "1");
        })
        .catch(() => { loggingIn = false; });
    }
  }, [isSignedIn, getToken]);

  return null;
}
