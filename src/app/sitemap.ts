import type { MetadataRoute } from "next";
import { sanityFetch } from "@/sanity/lib/fetch";
import { BLOGS_SITEMAP_QUERY } from "@/sanity/lib/queries";
import type { BLOGS_SITEMAP_QUERY_RESULT } from "@/sanity.types";

const BASE = "https://postlo.ai";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const blogSlugs = await sanityFetch<BLOGS_SITEMAP_QUERY_RESULT>({
    query: BLOGS_SITEMAP_QUERY,
    tags: ["blog"],
    revalidate: 3600,
  });

  const blogEntries: MetadataRoute.Sitemap = blogSlugs.map(({ slug, _updatedAt }) => ({
    url: `${BASE}/blogs/${slug}`,
    lastModified: new Date(_updatedAt),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [
    {
      url: BASE,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE}/how-it-works`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE}/pricing`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE}/blogs`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    ...blogEntries,
    {
      url: `${BASE}/support`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
