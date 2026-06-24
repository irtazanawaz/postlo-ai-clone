import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { sanityFetch, POSTS_PER_PAGE } from "@/sanity/lib/fetch";
import {
  BLOGS_QUERY,
  BLOGS_COUNT_QUERY,
  FEATURED_BLOG_QUERY,
} from "@/sanity/lib/queries";
import type {
  BLOGS_QUERY_RESULT,
  BLOGS_COUNT_QUERY_RESULT,
  FEATURED_BLOG_QUERY_RESULT,
} from "@/sanity.types";
import BlogCard from "@/components/marketing/blog/BlogCard";
import JsonLd from "@/components/marketing/JsonLd";
import { blogImage, authorImage } from "@/sanity/lib/image";

export const metadata: Metadata = {
  title: "Blog – Postlo AI",
  description:
    "Explore AI social media tips, platform updates, creator strategies, and product insights from the Postlo AI team.",
  alternates: { canonical: "https://postlo.ai/blogs" },
  openGraph: {
    url: "https://postlo.ai/blogs",
    title: "Blog – Postlo AI",
    description:
      "AI social media tips, platform updates, creator strategies, and product insights.",
  },
};

const blogListingSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Postlo AI Blog",
  url: "https://postlo.ai/blogs",
  description:
    "AI social media tips, platform updates, creator strategies, and product insights from the Postlo AI team.",
  publisher: {
    "@type": "Organization",
    name: "Postlo AI",
    logo: { "@type": "ImageObject", url: "https://postlo.ai/images/Logo.png" },
  },
};

type SearchParams = { page?: string };

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam ?? 1));
  const start = (page - 1) * POSTS_PER_PAGE;
  const end = start + POSTS_PER_PAGE;

  const [posts, total, featured] = await Promise.all([
    sanityFetch<BLOGS_QUERY_RESULT>({
      query: BLOGS_QUERY,
      params: { start, end },
      tags: ["blog"],
    }),
    sanityFetch<BLOGS_COUNT_QUERY_RESULT>({
      query: BLOGS_COUNT_QUERY,
      tags: ["blog"],
    }),
    page === 1
      ? sanityFetch<FEATURED_BLOG_QUERY_RESULT>({
          query: FEATURED_BLOG_QUERY,
          tags: ["blog"],
        })
      : Promise.resolve(null),
  ]);

  const totalPages = Math.ceil(total / POSTS_PER_PAGE);
  const gridPosts = featured
    ? posts.filter((p) => p._id !== featured._id)
    : posts;

  return (
    <main style={{ background: "var(--color-dark)", minHeight: "100vh" }}>
      <JsonLd data={blogListingSchema} />

      {/* Hero */}
      <section
        className="pt-36 pb-16 px-6 text-center"
        style={{ background: "var(--color-dark)" }}
      >
        <p
          className="text-[11px] font-semibold tracking-[2.5px] uppercase mb-4"
          style={{ color: "var(--color-primary)" }}
        >
          Postlo AI Blog
        </p>
        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-medium uppercase mb-5"
          style={{
            fontFamily: "var(--font-hero)",
            color: "var(--color-off-white)",
            letterSpacing: 0,
          }}
        >
          Insights &amp; Ideas
        </h1>
        <p
          className="text-base max-w-xl mx-auto"
          style={{ color: "var(--color-muted2)", lineHeight: "1.7" }}
        >
          AI social media tips, product updates, creator strategies, and more
          from the Postlo AI team.
        </p>
      </section>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        {/* Featured post — page 1 only */}
        {featured && page === 1 && (
          <FeaturedPost post={featured} />
        )}

        {/* Grid */}
        {gridPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridPosts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p style={{ color: "var(--color-muted)" }}>No posts yet — check back soon.</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination currentPage={page} totalPages={totalPages} />
        )}
      </div>
    </main>
  );
}

// ── Featured Post ─────────────────────────────────────────────────────────────

function FeaturedPost({ post }: { post: NonNullable<FEATURED_BLOG_QUERY_RESULT> }) {
  const imageUrl = post.featuredImage?.asset ? blogImage(post.featuredImage) : null;
  const avatarUrl = post.author?.image?.asset ? authorImage(post.author.image) : null;
  const primaryCategory = post.categories?.[0];

  const CATEGORY_COLORS: Record<string, string> = {
    purple: "#7b2fff",
    coral: "#ff6b4a",
    green: "#22d46b",
    blue: "#3b8bff",
  };

  return (
    <Link
      href={`/blogs/${post.slug.current}`}
      className="group flex flex-col lg:flex-row overflow-hidden rounded-2xl border mb-14 transition-all duration-300 hover:-translate-y-1"
      style={{ background: "var(--color-dark3)", borderColor: "var(--color-border2)" }}
    >
      {/* Image */}
      <div className="relative w-full lg:w-[55%] aspect-[16/9] lg:aspect-auto overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={post.featuredImage?.alt ?? post.title}
            fill
            priority
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        ) : (
          <div
            className="w-full h-full min-h-[260px]"
            style={{ background: "var(--color-dark4)" }}
          />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col justify-center p-8 lg:p-10 lg:w-[45%]">
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
            style={{ background: "var(--color-primary)", color: "#fff" }}
          >
            Featured
          </span>
          {primaryCategory && (
            <span
              className="text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
              style={{
                background: CATEGORY_COLORS[primaryCategory.color ?? "purple"] ?? "#7b2fff",
                color: "#fff",
              }}
            >
              {primaryCategory.title}
            </span>
          )}
        </div>
        <h2
          className="text-xl md:text-2xl font-semibold leading-snug mb-3 transition-colors group-hover:text-primary"
          style={{ color: "var(--color-off-white)" }}
        >
          {post.title}
        </h2>
        <p
          className="text-sm leading-7 mb-6 line-clamp-3"
          style={{ color: "var(--color-muted2)" }}
        >
          {post.excerpt}
        </p>
        <div className="flex items-center gap-2.5">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={post.author?.name ?? "Author"}
              width={30}
              height={30}
              className="rounded-full object-cover"
            />
          ) : (
            <div
              className="w-7.5 h-7.5 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: "var(--color-secondary)", color: "#fff" }}
            >
              {post.author?.name?.[0] ?? "A"}
            </div>
          )}
          <span className="text-sm font-medium" style={{ color: "var(--color-off-white)" }}>
            {post.author?.name}
          </span>
          <span style={{ color: "var(--color-muted)" }}>·</span>
          <span className="text-sm" style={{ color: "var(--color-muted)" }}>
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          {post.readingTime && (
            <>
              <span style={{ color: "var(--color-muted)" }}>·</span>
              <span className="text-sm" style={{ color: "var(--color-muted)" }}>
                {post.readingTime} min read
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}

// ── Pagination ────────────────────────────────────────────────────────────────

function Pagination({ currentPage, totalPages }: { currentPage: number; totalPages: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mt-14">
      {currentPage > 1 && (
        <Link
          href={`/blogs?page=${currentPage - 1}`}
          className="px-4 py-2 rounded-lg text-sm font-medium border transition-colors hover:border-primary"
          style={{
            background: "var(--color-dark3)",
            borderColor: "var(--color-border)",
            color: "var(--color-off-white)",
          }}
        >
          ← Previous
        </Link>
      )}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={`/blogs?page=${p}`}
          className="w-9 h-9 rounded-lg text-sm font-medium flex items-center justify-center border transition-colors"
          style={{
            background: p === currentPage ? "var(--color-primary)" : "var(--color-dark3)",
            borderColor: p === currentPage ? "var(--color-primary)" : "var(--color-border)",
            color: p === currentPage ? "#fff" : "var(--color-muted2)",
          }}
        >
          {p}
        </Link>
      ))}
      {currentPage < totalPages && (
        <Link
          href={`/blogs?page=${currentPage + 1}`}
          className="px-4 py-2 rounded-lg text-sm font-medium border transition-colors hover:border-primary"
          style={{
            background: "var(--color-dark3)",
            borderColor: "var(--color-border)",
            color: "var(--color-off-white)",
          }}
        >
          Next →
        </Link>
      )}
    </div>
  );
}
