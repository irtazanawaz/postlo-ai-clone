import { apiRequest } from "@/lib/api/request";

export async function rewriteCaption(content: string): Promise<string> {
  const res = await apiRequest<{ rewritten: string }>({
    url: "/posts/ai-rewrite",
    method: "POST",
    data: { content },
  });
  return res.rewritten;
}

export type PostFormat = "one_short" | "one_long";
export type PostTone = "excited" | "pro" | "casual" | "funny" | "inspire";

export interface GenerateCaptionParams {
  research: string;
  tone: PostTone;
  format: PostFormat;
  isPicture?: boolean;
  images?: string[];
}

type ContentItem = string | { content?: string | { content?: string } };

function extractContentText(item: ContentItem): string {
  if (typeof item === "string") return item;
  if (typeof item.content === "string") return item.content;
  return (item.content as { content?: string })?.content ?? "";
}

export async function generateAICaption(
  params: GenerateCaptionParams,
): Promise<string> {
  const ndjson = await apiRequest<string>({
    url: "/posts/generator",
    method: "POST",
    timeout: 120_000,
    data: {
      research: params.research,
      tone: params.tone,
      format: params.format,
      isPicture: params.isPicture ?? false,
      ...(params.images &&
        params.images.length > 0 && { images: params.images }),
    },
    responseType: "text",
  });

  let finalOutput: { hook?: string; content?: ContentItem[] } | null = null;

  for (const line of ndjson.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const parsed = JSON.parse(trimmed) as {
        data?: { output?: { hook?: string; content?: ContentItem[] } };
      };
      const output = parsed?.data?.output;
      if (output?.hook && Array.isArray(output?.content)) {
        finalOutput = output;
      }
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
