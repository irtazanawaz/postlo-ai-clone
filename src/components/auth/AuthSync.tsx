"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { setTokenGetter, publicClient } from "@/lib/api/axios";
import { apiRequest } from "@/lib/api";

const REGISTER_KEY = "postlo_auth_registered";
const LOGIN_KEY = "postlo_auth_logged_in";

let registering = false;
let loggingIn = false;

export default function AuthSync() {
  const { getToken, isSignedIn } = useAuth();

  setTokenGetter(() => getToken());

  useEffect(() => {
    if (!isSignedIn) return;

    if (!sessionStorage.getItem(REGISTER_KEY) && !registering) {
      registering = true;
      getToken()
        .then((providerToken) => {
          if (!providerToken) {
            registering = false;
            return;
          }
          return publicClient
            .post("/auth/register", { provider: "CLERK", providerToken })
            .then(() => sessionStorage.setItem(REGISTER_KEY, "1"));
        })
        .catch(() => { registering = false; });
    }

    if (!sessionStorage.getItem(LOGIN_KEY) && !loggingIn) {
      loggingIn = true;
      apiRequest({ url: "/auth/clerk-login", method: "POST" })
        .then(() => sessionStorage.setItem(LOGIN_KEY, "1"))
        .catch(() => { loggingIn = false; });
    }
  }, [isSignedIn, getToken]);

  return null;
}
