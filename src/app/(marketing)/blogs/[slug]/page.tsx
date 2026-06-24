import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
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

  const heroUrl = post.featuredImage?.asset ? blogImage(post.featuredImage) : null;
  const avatarUrl = post.author?.image?.asset ? authorImage(post.author.image) : null;

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt,
    url: `https://postlo.ai/blogs/${slug}`,
    author: {
      "@type": "Person",
      name: post.author?.name,
    },
    publisher: {
      "@type": "Organization",
      name: "Postlo AI",
      logo: { "@type": "ImageObject", url: "https://postlo.ai/images/Logo.png" },
    },
    ...(heroUrl ? { image: heroUrl } : {}),
  };

  return (
    <main style={{ background: "var(--color-dark)", minHeight: "100vh" }}>
      <JsonLd data={blogPostingSchema} />

      {/* Hero image */}
      {heroUrl && (
        <div className="relative w-full aspect-[21/9] overflow-hidden" style={{ maxHeight: 520 }}>
          <Image
            src={heroUrl}
            alt={post.featuredImage?.alt ?? post.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(10,10,15,0.2) 0%, rgba(10,10,15,0.85) 100%)",
            }}
          />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-6 pb-24">
        {/* Back link */}
        <div className="pt-10 mb-8">
          <Link
            href="/blogs"
            className="text-sm transition-colors hover:text-primary"
            style={{ color: "var(--color-muted)" }}
          >
            ← Back to Blog
          </Link>
        </div>

        {/* Categories */}
        {post.categories && post.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.categories.map((cat) => (
              <span
                key={cat.slug.current}
                className="text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
                style={{ background: "var(--color-dark4)", color: "var(--color-muted2)", border: "1px solid var(--color-border)" }}
              >
                {cat.title}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h1
          className="text-3xl md:text-4xl font-semibold leading-tight mb-6"
          style={{ color: "var(--color-off-white)" }}
        >
          {post.title}
        </h1>

        {/* Author + meta */}
        <div
          className="flex items-center gap-3 pb-8 mb-10"
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={post.author?.name ?? "Author"}
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
          ) : (
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
              style={{ background: "var(--color-secondary)", color: "#fff" }}
            >
              {post.author?.name?.[0] ?? "A"}
            </div>
          )}
          <div>
            <p className="text-sm font-medium" style={{ color: "var(--color-off-white)" }}>
              {post.author?.name}
            </p>
            <div className="flex items-center gap-2 text-xs" style={{ color: "var(--color-muted)" }}>
              <span>
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              {post.readingTime && (
                <>
                  <span>·</span>
                  <span>{post.readingTime} min read</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Excerpt */}
        <p
          className="text-lg leading-8 mb-8 font-light"
          style={{ color: "var(--color-muted2)" }}
        >
          {post.excerpt}
        </p>

        {/* Body */}
        <PortableTextRenderer content={post.body} />

        {/* Author bio */}
        {post.author?.bio && (
          <div
            className="mt-14 p-6 rounded-xl flex gap-4"
            style={{
              background: "var(--color-dark3)",
              border: "1px solid var(--color-border)",
            }}
          >
            {avatarUrl && (
              <Image
                src={avatarUrl}
                alt={post.author.name}
                width={52}
                height={52}
                className="rounded-full object-cover flex-shrink-0"
              />
            )}
            <div>
              <p className="text-sm font-semibold mb-1" style={{ color: "var(--color-off-white)" }}>
                {post.author.name}
              </p>
              {post.author.role && (
                <p className="text-xs mb-2" style={{ color: "var(--color-primary)" }}>
                  {post.author.role}
                </p>
              )}
              <p className="text-sm leading-6" style={{ color: "var(--color-muted2)" }}>
                {post.author.bio}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <section
          className="py-16 px-6"
          style={{ borderTop: "1px solid var(--color-border)", background: "var(--color-dark2)" }}
        >
          <div className="max-w-6xl mx-auto">
            <h2
              className="text-xl font-semibold mb-8"
              style={{ color: "var(--color-off-white)" }}
            >
              Related Posts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((post) => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
