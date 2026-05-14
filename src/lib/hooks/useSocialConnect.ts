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

export function useSocialConnect(
  onConnected?: () => void,
  onPageSelection?: (integrationId: string, provider: string) => void,
  onPinterestConnected?: (integrationId: string) => void,
) {
  const setStatus = useSocialStore((s) => s.setStatus);
  const reset = useSocialStore((s) => s.reset);
  const onConnectedRef = useRef(onConnected);
  const onPageSelectionRef = useRef(onPageSelection);
  const onPinterestConnectedRef = useRef(onPinterestConnected);
  onConnectedRef.current = onConnected;
  onPageSelectionRef.current = onPageSelection;
  onPinterestConnectedRef.current = onPinterestConnected;

  const startConnect = useCallback(
    async (provider: SocialProviderIdentifier) => {
      setStatus(provider, "connecting");

      try {
        const { url } = await getSocialOAuthUrl(provider);

        const tab = window.open(url, "_blank");
        if (!tab) {
          toast.error(
            "Could not open a new tab — please allow pop-ups for this site.",
          );
          reset(provider);
          return;
        }

        let closedTimer: ReturnType<typeof setInterval> | undefined;

        const cleanup = () => {
          window.removeEventListener("message", handleMessage);
          clearInterval(closedTimer);
          try {
            tab.close();
          } catch {}
        };

        const handleMessage = (event: MessageEvent<OAuthCallbackMessage>) => {
          if (event.origin !== window.location.origin) return;
          const {
            type,
            provider: cbProvider,
            code,
            state,
            error,
          } = event.data ?? {};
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
              if (provider.toLowerCase().includes("pinterest") && res.id) {
                reset(provider);
                onPinterestConnectedRef.current?.(res.id);
              } else if (res.inBetweenSteps && res.id) {
                reset(provider);
                onPageSelectionRef.current?.(res.id, provider);
              } else {
                setStatus(provider, "success");
                toast.success(
                  `${capitalize(toSocialProviderSlug(provider))} connected!`,
                );
                onConnectedRef.current?.();
              }
            })
            .catch((err: unknown) => {
              setStatus(provider, "error");
              toast.error(
                err instanceof ApiError
                  ? err.message
                  : `Failed to connect ${provider}`,
              );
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
        toast.error(
          err instanceof ApiError
            ? err.message
            : `Failed to start OAuth for ${provider}`,
        );
        reset(provider);
      }
    },
    [setStatus, reset],
  );

  return { startConnect };
}
