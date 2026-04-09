"use client";

import { useCallback, useRef } from "react";
import toast from "react-hot-toast";
import {
  ApiError,
  connectSocial,
  getSocialOAuthUrl,
  toSocialProviderSlug,
  type SocialProviderIdentifier,
} from "@/lib/api";
import { useSocialStore } from "@/lib/stores/socialStore";
import type { OAuthCallbackMessage } from "@/types/auth";

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Extracts a temporary provider ID from any response shape the backend may return. */
function extractTmpId(res: unknown): string | undefined {
  if (!res) return undefined;
  // Plain string: backend returned the ID directly
  if (typeof res === "string") return res || undefined;
  if (typeof res === "object") {
    const r = res as Record<string, unknown>;
    const candidate =
      r.id ?? r.tmpId ?? r.tmp_id ?? r.temporaryId ?? r.tempId ??
      r.integrationId ?? r.configurationId ?? r.connectionId;
    return typeof candidate === "string" ? candidate : undefined;
  }
  return undefined;
}

export function useSocialConnect(
  onConnected?: () => void,
  onPageSelection?: (tmpId: string, provider: string) => void
) {
  const setStatus          = useSocialStore((s) => s.setStatus);
  const reset              = useSocialStore((s) => s.reset);
  const onConnectedRef     = useRef(onConnected);
  const onPageSelectionRef = useRef(onPageSelection);
  onConnectedRef.current     = onConnected;
  onPageSelectionRef.current = onPageSelection;

  const startConnect = useCallback(
    async (provider: SocialProviderIdentifier) => {
      setStatus(provider, "connecting");

      try {
        const { url } = await getSocialOAuthUrl(provider);

        const tab = window.open(url, "_blank");
        if (!tab) {
          toast.error("Could not open a new tab — please allow pop-ups for this site.");
          reset(provider);
          return;
        }

        let closedTimer: ReturnType<typeof setInterval> | undefined;

        const cleanup = () => {
          window.removeEventListener("message", handleMessage);
          clearInterval(closedTimer);
          try { tab.close(); } catch { /* tab may already be closed */ }
        };

        const handleMessage = (event: MessageEvent<OAuthCallbackMessage>) => {
          if (event.origin !== window.location.origin) return;
          const { type, provider: cbProvider, code, state, error } = event.data ?? {};
          if (type !== "oauth_callback" || cbProvider !== provider) return;

          cleanup();

          if (error || !code || !state) {
            toast.error(`OAuth failed: ${error ?? "missing params"}`);
            reset(provider);
            return;
          }

          const timezone = String(new Date().getTimezoneOffset() * -1);
          connectSocial(provider, { code, state, timezone })
            .then((res) => {
              console.log("[useSocialConnect] connect response:", JSON.stringify(res));
              const tmpId = extractTmpId(res);
              if (tmpId) {
                // Provider requires further configuration (e.g. page selection)
                reset(provider);
                onPageSelectionRef.current?.(tmpId, provider);
              } else {
                setStatus(provider, "success");
                toast.success(`${capitalize(toSocialProviderSlug(provider))} connected!`);
                onConnectedRef.current?.();
              }
            })
            .catch((err: unknown) => {
              setStatus(provider, "error");
              toast.error(err instanceof ApiError ? err.message : `Failed to connect ${provider}`);
            });
        };

        window.addEventListener("message", handleMessage);

        closedTimer = setInterval(() => {
          if (tab.closed) {
            cleanup();
            reset(provider);
          }
        }, 500);
      } catch (err) {
        toast.error(err instanceof ApiError ? err.message : `Failed to start OAuth for ${provider}`);
        reset(provider);
      }
    },
    [setStatus, reset]
  );

  return { startConnect };
}
