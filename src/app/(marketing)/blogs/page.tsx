import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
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

      <section
        className="relative overflow-hidden text-center"
        style={{
          paddingTop: "calc(68px + 4rem)",
          paddingBottom: "5rem",
          background:
            "radial-gradient(ellipse 90% 70% at 15% 0%, rgba(123,47,255,0.18) 0%, transparent 65%)," +
            "radial-gradient(ellipse 70% 60% at 85% 0%, rgba(209,254,23,0.10) 0%, transparent 65%)," +
            "var(--color-dark2)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute rounded-full"
            style={{ width: 520, height: 520, top: -260, left: -100, background: "var(--color-secondary)", opacity: 0.07, filter: "blur(100px)" }}
          />
          <div
            className="absolute rounded-full"
            style={{ width: 380, height: 380, top: -160, right: -80, background: "var(--color-primary)", opacity: 0.06, filter: "blur(90px)" }}
          />
          <div
            className="absolute rounded-full"
            style={{ width: 200, height: 200, bottom: -60, left: "50%", transform: "translateX(-50%)", background: "var(--color-secondary)", opacity: 0.05, filter: "blur(60px)" }}
          />
        </div>

        <div className="relative px-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--color-primary)" }} />
            <p className="text-[11px] font-bold tracking-[3px] uppercase" style={{ color: "var(--color-primary-soft)" }}>
              Postlo AI Blog
            </p>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--color-primary)" }} />
          </div>

          <h1
            className="text-4xl md:text-5xl lg:text-[3.75rem] font-medium uppercase leading-tight mb-5"
            style={{ fontFamily: "var(--font-hero)", color: "var(--color-off-white)", letterSpacing: 0 }}
          >
            Insights &amp;{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Ideas
            </span>
          </h1>

          <p
            className="text-base md:text-lg max-w-xl mx-auto mb-8"
            style={{ color: "var(--color-muted2)", lineHeight: "1.8" }}
          >
            AI social media tips, product updates, creator strategies, and more
            from the Postlo AI team.
          </p>

          {total > 0 && <div
            className="inline-flex items-center rounded-full px-1 py-1 mx-auto"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {[
              { label: "Articles", value: total.toString() },
              { label: "Min read avg", value: "5 min" },
              { label: "Weekly updates", value: "✓" },
            ].map((stat, i, arr) => (
              <div key={stat.label} className="flex items-center">
                <div className="px-5 py-2 text-center">
                  <p className="text-sm font-semibold" style={{ color: "var(--color-off-white)" }}>
                    {stat.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider mt-0.5" style={{ color: "var(--color-muted)" }}>
                    {stat.label}
                  </p>
                </div>
                {i < arr.length - 1 && (
                  <div className="w-px h-8 shrink-0" style={{ background: "rgba(255,255,255,0.08)" }} />
                )}
              </div>
            ))}
          </div>}
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, var(--color-dark))" }}
        />
      </section>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        {featured && page === 1 && <FeaturedPost post={featured} />}

        {gridPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridPosts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="relative mb-8">
              <div
                className="absolute inset-0 rounded-full"
                style={{ background: "var(--color-secondary)", opacity: 0.12, filter: "blur(40px)", transform: "scale(1.8)" }}
              />
              <div
                className="absolute inset-0 rounded-full"
                style={{ border: "1px solid rgba(123,47,255,0.15)", transform: "scale(1.5)", borderRadius: "50%" }}
              />
              <div
                className="absolute inset-0 rounded-full"
                style={{ border: "1px solid rgba(123,47,255,0.08)", transform: "scale(2)", borderRadius: "50%" }}
              />
              <div
                className="relative w-[72px] h-[72px] rounded-2xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(123,47,255,0.2) 0%, rgba(123,47,255,0.08) 100%)",
                  border: "1px solid rgba(123,47,255,0.25)",
                  boxShadow: "0 0 30px rgba(123,47,255,0.12)",
                }}
              >
                <BookOpen size={30} style={{ color: "var(--color-secondary)" }} />
              </div>
            </div>

            <span
              className="inline-block text-[10px] font-bold uppercase tracking-[2.5px] px-3 py-1 rounded-full mb-4"
              style={{
                background: "rgba(123,47,255,0.1)",
                color: "var(--color-secondary)",
                border: "1px solid rgba(123,47,255,0.2)",
              }}
            >
              Coming Soon
            </span>

            <h3
              className="text-2xl font-semibold mb-3"
              style={{ color: "var(--color-off-white)" }}
            >
              Our first articles are on the way
            </h3>
            <p
              className="text-sm leading-[1.9] max-w-sm mb-8"
              style={{ color: "var(--color-muted2)" }}
            >
              Our editorial team is crafting in-depth guides on AI-powered social media, creator growth strategies, and platform updates. Check back soon.
            </p>

            <div className="flex items-center gap-3 flex-wrap justify-center">
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-on-primary transition-all hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
                  boxShadow: "0 4px 20px rgba(209,254,23,0.2)",
                }}
              >
                Get started free <ArrowRight size={13} />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:opacity-80"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  color: "var(--color-muted2)",
                }}
              >
                Back to home
              </Link>
            </div>
          </div>
        )}

        {totalPages > 1 && <Pagination currentPage={page} totalPages={totalPages} />}
      </div>
    </main>
  );
}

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
          <div className="w-full h-full min-h-65" style={{ background: "var(--color-dark4)" }} />
        )}
      </div>

      <div className="flex flex-col justify-center p-8 lg:p-10 lg:w-[45%]">
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
            style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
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
          className="text-xl md:text-2xl font-semibold leading-snug mb-3 transition-colors group-hover:text-primary-soft"
          style={{ color: "var(--color-off-white)" }}
        >
          {post.title}
        </h2>
        <p className="text-sm leading-7 mb-6 line-clamp-3" style={{ color: "var(--color-muted2)" }}>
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
            color: p === currentPage ? "var(--color-on-primary)" : "var(--color-muted2)",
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
