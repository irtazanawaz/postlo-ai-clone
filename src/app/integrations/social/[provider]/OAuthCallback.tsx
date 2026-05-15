"use client";

import { useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";

export default function OAuthCallback() {
  const { provider } = useParams<{ provider: string }>();
  const searchParams = useSearchParams();

  useEffect(() => {
    let code = searchParams.get("code");
    let state = searchParams.get("state");
    const error = searchParams.get("error");

    if (!code) code = searchParams.get("oauth_verifier");
    if (!state) state = searchParams.get("oauth_token");

    if (!window.opener) return;

    if (error || !code || !state) {
      window.opener.postMessage(
        { type: "oauth_callback", provider, error: error ?? "missing_params" },
        window.location.origin,
      );
    } else {
      window.opener.postMessage(
        { type: "oauth_callback", provider, code, state },
        window.location.origin,
      );
    }

    window.close();
  }, [provider, searchParams]);

  return (
    <div
      className="flex h-screen items-center justify-center"
      style={{ background: "var(--color-dark2)" }}
    >
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 14,
          color: "var(--color-muted3)",
        }}
      >
        Completing connection…
      </p>
    </div>
  );
}
