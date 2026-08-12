import Image from "next/image";
import Link from "next/link";
import { thumbnailImage, authorImage } from "@/sanity/lib/image";
import type { BLOGS_QUERY_RESULT } from "@/sanity.types";

type Props = { post: BLOGS_QUERY_RESULT[number] };

const CATEGORY_COLORS: Record<string, string> = {
  purple: "#7b2fff",
  coral: "#ff6b4a",
  green: "#22d46b",
  blue: "#3b8bff",
};

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogCard({ post }: Props) {
  const imageUrl = post.featuredImage?.asset
    ? thumbnailImage(post.featuredImage)
    : null;
  const avatarUrl = post.author?.image?.asset
    ? authorImage(post.author.image)
    : null;
  const primaryCategory = post.categories?.[0];

  return (
    <Link
      href={`/blogs/${post.slug.current}`}
      className="group flex flex-col overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1"
      style={{ background: "var(--color-dark3)", borderColor: "var(--color-border)" }}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-dark4">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={post.featuredImage?.alt ?? post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-xs" style={{ color: "var(--color-muted)" }}>No image</span>
          </div>
        )}
        {primaryCategory && (
          <span
            className="absolute top-3 left-3 text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
            style={{
              background: CATEGORY_COLORS[primaryCategory.color ?? "purple"] ?? "#7b2fff",
              color: "#fff",
            }}
          >
            {primaryCategory.title}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5">
        <h3
          className="text-[15px] font-semibold leading-snug mb-2 line-clamp-2 transition-colors group-hover:text-primary-soft"
          style={{ color: "var(--color-off-white)" }}
        >
          {post.title}
        </h3>
        <p
          className="text-sm leading-relaxed line-clamp-2 mb-4 flex-1"
          style={{ color: "var(--color-muted2)" }}
        >
          {post.excerpt}
        </p>

        <div
          className="flex items-center gap-2.5 pt-3"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={post.author?.name ?? "Author"}
              width={26}
              height={26}
              className="rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <div
              className="w-6.5 h-6.5 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-bold"
              style={{ background: "var(--color-secondary)", color: "#fff" }}
            >
              {post.author?.name?.[0] ?? "A"}
            </div>
          )}
          <span className="text-xs font-medium flex-1 truncate" style={{ color: "var(--color-off-white)" }}>
            {post.author?.name}
          </span>
          <div className="flex items-center gap-1.5 text-[11px] flex-shrink-0" style={{ color: "var(--color-muted)" }}>
            <span>{formatDate(post.publishedAt)}</span>
            {post.readingTime && (
              <>
                <span>·</span>
                <span>{post.readingTime} min</span>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
