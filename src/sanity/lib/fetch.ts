import type { QueryParams } from "next-sanity";
import { client, serverClient } from "./client";

export const POSTS_PER_PAGE = 9;

const DEFAULT_PARAMS = {} as QueryParams;

// Typed fetcher with ISR revalidation + cache tags
export async function sanityFetch<T>({
  query,
  params = DEFAULT_PARAMS,
  revalidate = 3600,
  tags = [],
}: {
  query: string;
  params?: QueryParams;
  revalidate?: number | false;
  tags?: string[];
}): Promise<T> {
  return client.fetch<T>(query, params, {
    next: {
      revalidate,
      tags: ["sanity", ...tags],
    },
  });
}

// Server-only — reads draft content (preview mode only)
export async function sanityFetchDraft<T>({
  query,
  params = DEFAULT_PARAMS,
}: {
  query: string;
  params?: QueryParams;
}): Promise<T> {
  return serverClient.fetch<T>(query, params, {
    next: { revalidate: 0 },
  });
}
