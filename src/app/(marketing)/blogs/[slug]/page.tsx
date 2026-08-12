import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, CalendarDays, ChevronRight, ArrowRight, Tag } from "lucide-react";
import { sanityFetch } from "@/sanity/lib/fetch";
import {
  BLOG_BY_SLUG_QUERY,
  BLOG_SLUGS_QUERY,
  RELATED_BLOGS_QUERY,
} from "@/sanity/lib/queries";
import type {
  BLOG_BY_SLUG_QUERY_RESULT,
  BLOG_SLUGS_QUERY_RESULT,
  RELATED_BLOGS_QUERY_RESULT,
} from "@/sanity.types";
import { blogImage, authorImage } from "@/sanity/lib/image";
import PortableTextRenderer from "@/components/marketing/blog/PortableTextRenderer";
import BlogCard from "@/components/marketing/blog/BlogCard";
import JsonLd from "@/components/marketing/JsonLd";
import TableOfContents from "@/components/marketing/blog/TableOfContents";
import { extractToc } from "@/lib/toc";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const slugs = await sanityFetch<BLOG_SLUGS_QUERY_RESULT>({
    query: BLOG_SLUGS_QUERY,
    tags: ["blog"],
  });
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = await sanityFetch<BLOG_BY_SLUG_QUERY_RESULT>({
    query: BLOG_BY_SLUG_QUERY,
    params: { slug },
    tags: [`blog:${slug}`],
  });
  if (!post) return {};

  const title = post.seo?.metaTitle ?? post.title;
  const description = post.seo?.metaDescription ?? post.excerpt;
  const ogImageUrl = post.seo?.ogImage?.asset
    ? blogImage(post.seo.ogImage)
    : post.featuredImage?.asset
    ? blogImage(post.featuredImage)
    : undefined;

  return {
    title: `${title} – Postlo AI Blog`,
    description,
    alternates: { canonical: `https://postlo.ai/blogs/${slug}` },
    ...(post.seo?.noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url: `https://postlo.ai/blogs/${slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      authors: post.author?.name ? [post.author.name] : undefined,
      ...(ogImageUrl
        ? { images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
  };
}

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  purple: { bg: "rgba(123,47,255,0.18)", text: "#b89aff", border: "rgba(123,47,255,0.3)" },
  coral:  { bg: "rgba(255,107,74,0.18)",  text: "#ffaa88", border: "rgba(255,107,74,0.3)" },
  green:  { bg: "rgba(34,212,107,0.18)",  text: "#5de89b", border: "rgba(34,212,107,0.3)" },
  blue:   { bg: "rgba(59,139,255,0.18)",  text: "#88c0ff", border: "rgba(59,139,255,0.3)" },
};

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;

  const post = await sanityFetch<BLOG_BY_SLUG_QUERY_RESULT>({
    query: BLOG_BY_SLUG_QUERY,
    params: { slug },
    tags: [`blog:${slug}`],
  });
  if (!post) notFound();

  const categorySlugList = post.categories?.map((c) => c.slug.current) ?? [];
  const related = categorySlugList.length
    ? await sanityFetch<RELATED_BLOGS_QUERY_RESULT>({
        query: RELATED_BLOGS_QUERY,
        params: { currentSlug: slug, categorySlugList },
        tags: ["blog"],
      })
    : [];

  const heroUrl   = post.featuredImage?.asset ? blogImage(post.featuredImage, 1200, 700) : null;
  const avatarUrl = post.author?.image?.asset ? authorImage(post.author.image) : null;
  const postUrl   = `https://postlo.ai/blogs/${slug}`;
  const toc       = extractToc(post.body);

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt,
    url: postUrl,
    author: { "@type": "Person", name: post.author?.name },
    publisher: {
      "@type": "Organization",
      name: "Postlo AI",
      logo: { "@type": "ImageObject", url: "https://postlo.ai/images/Logo.png" },
    },
    ...(heroUrl ? { image: heroUrl } : {}),
  };

  return (
    <div style={{ background: "var(--color-dark)", minHeight: "100vh" }}>
      <JsonLd data={blogPostingSchema} />

      <div
        className="relative overflow-hidden"
        style={{
          paddingTop: "68px",
          background:
            "radial-gradient(ellipse 80% 120% at 0% 50%, rgba(123,47,255,0.22) 0%, transparent 65%)," +
            "radial-gradient(ellipse 60% 100% at 100% 50%, rgba(209,254,23,0.10) 0%, transparent 65%)," +
            "var(--color-dark2)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute rounded-full"
            style={{ width: 500, height: 500, top: -180, left: -120, background: "var(--color-secondary)", opacity: 0.08, filter: "blur(90px)" }}
          />
          <div
            className="absolute rounded-full"
            style={{ width: 350, height: 350, bottom: -100, right: -60, background: "var(--color-primary)", opacity: 0.07, filter: "blur(80px)" }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 xl:gap-14 items-center">

            <div>
              <nav className="flex items-center gap-1.5 text-xs mb-6 flex-wrap" style={{ color: "rgba(255,255,255,0.45)" }}>
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
                <ChevronRight size={11} />
                <Link href="/blogs" className="transition-colors hover:text-white">Blog</Link>
                {post.categories?.[0] && (
                  <>
                    <ChevronRight size={11} />
                    <span style={{ color: "rgba(255,255,255,0.65)" }}>{post.categories[0].title}</span>
                  </>
                )}
              </nav>

              {post.categories && post.categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {post.categories.map((cat) => {
                    const c = CATEGORY_COLORS[cat.color ?? "purple"] ?? CATEGORY_COLORS.purple;
                    return (
                      <span
                        key={cat.slug.current}
                        className="text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-[1.5px]"
                        style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}
                      >
                        {cat.title}
                      </span>
                    );
                  })}
                </div>
              )}

              <h1
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.15] tracking-tight mb-7"
                style={{ color: "var(--color-off-white)" }}
              >
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-2.5">
                  {avatarUrl ? (
                    <Image
                      src={avatarUrl}
                      alt={post.author?.name ?? "Author"}
                      width={36}
                      height={36}
                      className="rounded-full object-cover shrink-0"
                      style={{ border: "2px solid rgba(255,255,255,0.15)" }}
                    />
                  ) : (
                    <div
                      className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-sm font-bold"
                      style={{ background: "linear-gradient(135deg, var(--color-secondary), var(--color-primary))", color: "var(--color-on-primary)" }}
                    >
                      {post.author?.name?.[0] ?? "A"}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold leading-tight" style={{ color: "var(--color-off-white)" }}>
                      {post.author?.name ?? "Postlo AI"}
                    </p>
                    {post.author?.role && (
                      <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.45)" }}>{post.author.role}</p>
                    )}
                  </div>
                </div>

                <div className="w-px h-5 hidden sm:block" style={{ background: "rgba(255,255,255,0.15)" }} />

                <div className="flex items-center gap-1.5 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                  <CalendarDays size={13} />
                  <span>{formattedDate}</span>
                </div>

                {post.readingTime && (
                  <div className="flex items-center gap-1.5 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                    <Clock size={13} />
                    <span>{post.readingTime} min read</span>
                  </div>
                )}
              </div>
            </div>

            {heroUrl && (
              <div
                className="relative rounded-2xl overflow-hidden shadow-2xl hidden lg:block"
                style={{ border: "1px solid rgba(255,255,255,0.1)", aspectRatio: "16/10" }}
              >
                <Image
                  src={heroUrl}
                  alt={post.featuredImage?.alt ?? post.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="400px"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to bottom right, rgba(123,47,255,0.08) 0%, transparent 60%)",
                    pointerEvents: "none",
                  }}
                />
              </div>
            )}
          </div>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-12 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, var(--color-dark))" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 xl:gap-16 items-start">

          <div className="min-w-0">
            <p
              className="text-lg leading-[1.9] mb-10 pb-10 font-light"
              style={{ color: "var(--color-muted2)", borderBottom: "1px solid var(--color-border)" }}
            >
              {post.excerpt}
            </p>

            <article>
              <PortableTextRenderer content={post.body} />
            </article>

            {post.tags && post.tags.length > 0 && (
              <div
                className="mt-12 pt-8 flex flex-wrap items-center gap-2"
                style={{ borderTop: "1px solid var(--color-border)" }}
              >
                <Tag size={12} style={{ color: "var(--color-muted)" }} />
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full"
                    style={{
                      background: "var(--color-dark3)",
                      color: "var(--color-muted2)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {post.author?.bio && (
              <div
                className="mt-10 rounded-2xl overflow-hidden"
                style={{ border: "1px solid var(--color-border2)", background: "var(--color-dark2)" }}
              >
                <div
                  className="h-1 w-full"
                  style={{ background: "linear-gradient(90deg, var(--color-primary) 0%, var(--color-secondary) 100%)" }}
                />
                <div className="p-6 sm:p-7 flex gap-5">
                  {avatarUrl ? (
                    <Image
                      src={avatarUrl}
                      alt={post.author.name}
                      width={60}
                      height={60}
                      className="rounded-full object-cover shrink-0 self-start"
                      style={{ border: "2px solid var(--color-border2)" }}
                    />
                  ) : (
                    <div
                      className="w-[60px] h-[60px] rounded-full shrink-0 self-start flex items-center justify-center text-base font-bold"
                      style={{ background: "linear-gradient(135deg, var(--color-secondary), var(--color-primary))", color: "var(--color-on-primary)" }}
                    >
                      {post.author.name[0]}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-sm font-semibold" style={{ color: "var(--color-off-white)" }}>
                        {post.author.name}
                      </span>
                      {post.author.role && (
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider"
                          style={{
                            background: "rgba(209,254,23,0.1)",
                            color: "var(--color-primary-soft)",
                            border: "1px solid rgba(209,254,23,0.2)",
                          }}
                        >
                          {post.author.role}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-[1.8]" style={{ color: "var(--color-muted2)" }}>
                      {post.author.bio}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <aside className="hidden lg:block sticky top-28 self-start">
            <div className="space-y-5">
              {toc.length > 0 && (
                <div
                  className="rounded-xl p-5"
                  style={{ background: "var(--color-dark2)", border: "1px solid var(--color-border)" }}
                >
                  <TableOfContents items={toc} />
                </div>
              )}

              <div
                className="rounded-xl p-5 text-center"
                style={{
                  background: "linear-gradient(135deg, rgba(123,47,255,0.12) 0%, rgba(209,254,23,0.07) 100%)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[2px] mb-2" style={{ color: "var(--color-primary-soft)" }}>
                  Postlo AI
                </p>
                <p className="text-sm font-semibold mb-1.5" style={{ color: "var(--color-off-white)" }}>
                  Schedule smarter with AI
                </p>
                <p className="text-xs mb-4 leading-relaxed" style={{ color: "var(--color-muted)" }}>
                  Write, generate &amp; publish to every platform — for free.
                </p>
                <Link
                  href="/sign-up"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full text-on-primary transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))" }}
                >
                  Try free <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 md:px-8 pb-6">
        <div
          className="relative overflow-hidden rounded-2xl px-8 py-10 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(123,47,255,0.15) 0%, rgba(209,254,23,0.10) 100%)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div
            className="absolute pointer-events-none rounded-full"
            style={{ width: 300, height: 300, top: -100, left: -60, background: "var(--color-secondary)", opacity: 0.07, filter: "blur(70px)" }}
          />
          <div
            className="absolute pointer-events-none rounded-full"
            style={{ width: 240, height: 240, bottom: -80, right: -40, background: "var(--color-primary)", opacity: 0.07, filter: "blur(60px)" }}
          />
          <div className="relative">
            <p className="text-[11px] font-bold uppercase tracking-[2.5px] mb-3" style={{ color: "var(--color-primary-soft)" }}>
              Postlo AI
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold mb-3 leading-snug" style={{ color: "var(--color-off-white)" }}>
              Create &amp; schedule smarter social content
            </h2>
            <p className="text-sm mb-7 max-w-md mx-auto" style={{ color: "var(--color-muted2)" }}>
              Write AI posts, generate images &amp; videos, and publish to every platform — all in one place. Start free today.
            </p>
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-on-primary transition-all hover:opacity-90 hover:gap-3"
              style={{
                background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
                boxShadow: "0 8px 32px rgba(209,254,23,0.28)",
              }}
            >
              Get started free <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section
          className="py-16 px-5 md:px-8"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div
                  className="w-1 h-5 rounded-full"
                  style={{ background: "linear-gradient(to bottom, var(--color-primary), var(--color-secondary))" }}
                />
                <h2 className="text-xl font-semibold" style={{ color: "var(--color-off-white)" }}>
                  Related Articles
                </h2>
              </div>
              <Link
                href="/blogs"
                className="text-sm flex items-center gap-1 transition-colors hover:text-primary-soft"
                style={{ color: "var(--color-muted2)" }}
              >
                View all <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((p) => (
                <BlogCard key={p._id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
