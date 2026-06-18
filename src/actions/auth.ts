"use server";

import { cookies } from "next/headers";
import type { AuthUser, AuthProvider } from "@/types/auth";

const API = process.env.NEXT_PUBLIC_API_BASE_URL!;
const COOKIE_NAME = "auth";
const MAX_AGE = 30 * 24 * 60 * 60;

export type ActionResult<T = void> = {
  data?: T;
  error?: string;
  status?: number;
};

function parseErrorMessage(body: Record<string, unknown>): string {
  const msg = body?.message ?? body?.error;
  return Array.isArray(msg) ? (msg[0] as string) : (msg as string) ?? "Something went wrong";
}

function errorResult<T>(error: string, status: number): ActionResult<T> {
  return { error, status };
}

function extractJwtFromResponse(res: Response): string | null {
  const setCookie = res.headers.get("set-cookie");
  if (setCookie) {
    const match = setCookie.match(/(?:^|,\s*)auth=([^;,]+)/i);
    if (match) return decodeURIComponent(match[1]);
  }
  return res.headers.get(COOKIE_NAME) ?? res.headers.get("Auth") ?? null;
}

async function setAuthCookie(jwt: string): Promise<void> {
  const store = await cookies();
  store.set(COOKIE_NAME, jwt, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: MAX_AGE,
    path: "/",
  });
}

async function fetchCurrentUser(jwt: string): Promise<AuthUser | null> {
  try {
    const res = await fetch(`${API}/user/self`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function loginAction(data: {
  email: string;
  password: string;
}): Promise<ActionResult<{ user: AuthUser }>> {
  try {
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider: "LOCAL", ...data }),
    });

    const rawText = await res.text().catch(() => "");
    let body: Record<string, unknown> = {};
    try { body = rawText ? JSON.parse(rawText) : {}; } catch { body = { message: rawText }; }
    if (!res.ok) return errorResult(parseErrorMessage(body), res.status);

    const jwt = extractJwtFromResponse(res);
    if (jwt) await setAuthCookie(jwt);
    const user = await fetchCurrentUser(jwt ?? "");
    if (!user) return errorResult("Login succeeded but session could not be loaded", 500);
    return { data: { user } };
  } catch {
    return errorResult("Something went wrong. Please try again.", 500);
  }
}

export async function registerAction(data: {
  name: string;
  lastName: string;
  email: string;
  password: string;
  organization?: string;
}): Promise<ActionResult<{ user?: AuthUser; activate?: boolean }>> {
  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ provider: "LOCAL", ...data }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    return errorResult(parseErrorMessage(body), res.status);
  }

  const body = await res.json().catch(() => ({})) as { activate?: boolean };
  if (body.activate) return { data: { activate: true } };

  const jwt = extractJwtFromResponse(res);
  if (jwt) await setAuthCookie(jwt);
  const user = await fetchCurrentUser(jwt ?? "");
  return { data: { user: user ?? undefined } };
}

export async function getCurrentUserAction(): Promise<ActionResult<{ user: AuthUser }>> {
  const cookieStore = await cookies();
  const jwt = cookieStore.get(COOKIE_NAME)?.value;
  if (!jwt) return errorResult("No session", 401);
  const user = await fetchCurrentUser(jwt);
  if (!user) return errorResult("Session expired", 401);
  return { data: { user } };
}

export async function signOutAction(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function oauthCallbackAction(
  provider: "google" | "apple",
  code: string,
): Promise<ActionResult<{ user?: AuthUser; registrationToken?: string }>> {
  const res = await fetch(`${API}/auth/oauth/${provider}/exists`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });

  if (!res.ok) return errorResult(`${provider} sign-in failed`, res.status);

  const body = await res.json().catch(() => ({})) as { token?: string };

  if (body.token) {
    return { data: { registrationToken: body.token } };
  }

  const jwt = extractJwtFromResponse(res);
  if (jwt) await setAuthCookie(jwt);
  const user = await fetchCurrentUser(jwt ?? "");
  if (!user) return errorResult("Sign-in succeeded but session could not be loaded", 500);
  return { data: { user } };
}

export async function oauthRegisterAction(
  provider: AuthProvider,
  providerToken: string,
): Promise<ActionResult<{ user: AuthUser }>> {
  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ provider, providerToken }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    return errorResult(parseErrorMessage(body), res.status);
  }

  const jwt = extractJwtFromResponse(res);
  if (jwt) await setAuthCookie(jwt);
  const user = await fetchCurrentUser(jwt ?? "");
  if (!user) return errorResult("Registration succeeded but session could not be loaded", 500);
  return { data: { user } };
}

export async function resendActivationAction(email: string): Promise<void> {
  await fetch(`${API}/auth/resend-activation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  }).catch(() => {});
}

export async function forgotPasswordAction(email: string): Promise<void> {
  await fetch(`${API}/auth/forgot`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  }).catch(() => {});
}

export async function resetPasswordAction(
  token: string,
  password: string,
): Promise<ActionResult<{ reset: boolean }>> {
  const res = await fetch(`${API}/auth/forgot-return`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, password, repeatPassword: password }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    return errorResult(parseErrorMessage(body), res.status);
  }

  const body = await res.json().catch(() => ({})) as { reset?: boolean };
  return { data: { reset: !!body.reset } };
}

export async function activateAccountAction(
  code: string,
): Promise<ActionResult<{ user: AuthUser }>> {
  const res = await fetch(`${API}/auth/activate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });

  if (!res.ok) return errorResult("Activation failed", res.status);

  const body = await res.json().catch(() => ({})) as { can?: boolean };
  if (!body.can) return errorResult("Invalid or already used link", 400);

  const jwt = extractJwtFromResponse(res);
  if (jwt) await setAuthCookie(jwt);
  const user = await fetchCurrentUser(jwt ?? "");
  if (!user) return errorResult("Activation succeeded but session could not be loaded", 500);
  return { data: { user } };
}
