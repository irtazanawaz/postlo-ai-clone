"use client";

import { useCallback } from "react";
import toast from "react-hot-toast";
import { apiRequest, ApiError } from "@/lib/api";
import { useSocialStore } from "@/lib/stores/socialStore";

function openOAuthTab(url: string): Window | null {
  return window.open(url, "_blank");
}

interface OAuthStartResponse {
  url: string;
}

export function useSocialConnect(onConnected?: () => void) {
  const setStatus = useSocialStore((s) => s.setStatus);
  const reset = useSocialStore((s) => s.reset);

  const finishConnect = useCallback(
    async (provider: string, code: string, state: string) => {
      const timezone = String(new Date().getTimezoneOffset() * -1);
      try {
        await apiRequest({
          url: `/integrations/social/${provider}/connect`,
          method: "POST",
          data: { code, state, timezone },
        });
        setStatus(provider, "success");
        toast.success(`${provider.charAt(0).toUpperCase() + provider.slice(1)} connected!`);
        onConnected?.();
      } catch (err) {
        setStatus(provider, "error");
        toast.error(err instanceof ApiError ? err.message : `Failed to connect ${provider}`);
      }
    },
    [setStatus, onConnected]
  );

  const startConnect = useCallback(
    async (provider: string) => {
      setStatus(provider, "connecting");
      try {
        // 1. Get OAuth URL from backend
        const { url } = await apiRequest<OAuthStartResponse>({
          url: `/integrations/social/${provider}`,
          method: "GET",
        });

        const popup = openOAuthTab(url);
        if (!popup) {
          toast.error("Popup blocked — please allow popups for this site.");
          reset(provider);
          return;
        }

        const handleMessage = (event: MessageEvent) => {
          if (event.origin !== window.location.origin) return;
          const { type, provider: cbProvider, code, state, error } = event.data ?? {};
          if (type !== "oauth_callback" || cbProvider !== provider) return;

          window.removeEventListener("message", handleMessage);
          clearInterval(timer);
          popup.close();

          if (error) {
            toast.error(`OAuth failed: ${error}`);
            reset(provider);
            return;
          }

          finishConnect(provider, code, state);
        };

        window.addEventListener("message", handleMessage);

        // 4. Cleanup if user closes popup manually
        const timer = setInterval(() => {
          if (popup.closed) {
            clearInterval(timer);
            window.removeEventListener("message", handleMessage);
            reset(provider);
          }
        }, 500);
      } catch (err) {
        toast.error(err instanceof ApiError ? err.message : `Failed to connect ${provider}`);
        reset(provider);
      }
    },
    [setStatus, reset, finishConnect]
  );

  return { startConnect };
}
