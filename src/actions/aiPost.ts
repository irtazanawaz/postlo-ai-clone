"use server";

import { cookies } from "next/headers";
import type { PostTone, PostFormat } from "@/services/aiPost";

const BACKEND_URL = (
  process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? ""
).replace(/\/$/, "");

const JWT_COOKIE = "auth";

async function authHeader(): Promise<Record<string, string>> {
  const store = await cookies();
  const jwt = store.get(JWT_COOKIE)?.value;
  return jwt ? { Authorization: `Bearer ${jwt}` } : {};
}

type ContentItem = string | { content?: string | { content?: string } };

function extractContentText(item: ContentItem): string {
  if (typeof item === "string") return item;
  if (typeof item.content === "string") return item.content;
  return (item.content as { content?: string })?.content ?? "";
}

export async function uploadAIContextImageAction(
  formData: FormData,
): Promise<{ id: string; path: string }> {
  const file = formData.get("file") as File;
  if (!file) throw new Error("No file provided");
  const out = new FormData();
  out.append("file", file, file.name);
  out.append("preventSave", "true");
  const res = await fetch(`${BACKEND_URL}/media/upload-simple`, {
    method: "POST",
    headers: { ...(await authHeader()) },
    body: out,
    signal: AbortSignal.timeout(60_000),
  });
  const rawText = await res.text().catch(() => "");
  if (!res.ok) {
    let message = `Upload failed (${res.status})`;
    try { const b = JSON.parse(rawText); message = b.message ?? b.error ?? message; } catch {}
    throw new Error(message);
  }
  const json = JSON.parse(rawText || "{}");
  const data = (json?.data ?? json) as { id: string; path: string };
  return data;
}

export async function rewriteCaptionAction(content: string): Promise<string> {
  const res = await fetch(`${BACKEND_URL}/posts/ai-rewrite`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      ...(await authHeader()),
    },
    body: JSON.stringify({ content }),
    signal: AbortSignal.timeout(30_000),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as { message?: string };
    throw new Error(err.message ?? `Rewrite failed (${res.status})`);
  }

  const data = await res.json() as { rewritten: string };
  return data.rewritten;
}

export async function generateAICaptionAction(params: {
  research: string;
  tone: PostTone;
  format: PostFormat;
  isPicture?: boolean;
  images?: string[];
}): Promise<string> {
  const res = await fetch(`${BACKEND_URL}/posts/generator`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      ...(await authHeader()),
    },
    body: JSON.stringify({
      research: params.research,
      tone: params.tone,
      format: params.format,
      isPicture: params.isPicture ?? false,
      ...(params.images && params.images.length > 0 && { images: params.images }),
    }),
    signal: AbortSignal.timeout(120_000),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as { message?: string };
    throw new Error(err.message ?? `Caption generation failed (${res.status})`);
  }

  const ndjson = await res.text();
  let finalOutput: { hook?: string; content?: ContentItem[] } | null = null;

  for (const line of ndjson.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const parsed = JSON.parse(trimmed) as {
        data?: { output?: { hook?: string; content?: ContentItem[] } };
      };
      const output = parsed?.data?.output;
      if (output?.hook && Array.isArray(output?.content)) finalOutput = output;
    } catch {
      // skip malformed lines
    }
  }

  if (!finalOutput) return "";

  const hook = finalOutput.hook ?? "";
  const contentText = (finalOutput.content ?? [])
    .map(extractContentText)
    .filter(Boolean)
    .join("\n");

  return hook + (contentText ? "\n" + contentText : "");
}
