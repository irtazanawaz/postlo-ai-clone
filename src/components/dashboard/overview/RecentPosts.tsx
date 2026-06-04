import Link from "next/link";
import Empty from "@/components/ui/Empty";
import { PLATFORM_ICON } from "@/lib/constants";
import type { RecentPostItem } from "@/types/overview";

const AI_TAG_ICONS: Record<string, string> = {
  "AI Written": "/icons/✍️.png",
  "AI Image": "/icons/🖼️.png",
  "AI Video": "/icons/🎬.png",
};

interface Props {
  posts: RecentPostItem[];
  isLoading: boolean;
}

export default function RecentPosts({ posts, isLoading }: Props) {
  return (
    <div
      className="rounded-xl border border-border p-5 min-h-96 flex flex-col gap-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
      style={{ background: "var(--color-dark3)" }}
    >
      <div className="flex items-center justify-between">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: 14,
            color: "var(--color-off-white)",
          }}
        >
          Recent Posts
        </p>
        <Link
          href="/recent-posts"
          className="text-xs transition-opacity hover:opacity-80 cursor-pointer"
          style={{
            color: "var(--color-primary)",
            fontFamily: "var(--font-sans)",
            fontWeight: 500,
          }}
        >
          View All
        </Link>
      </div>

      <div className="flex flex-col">
        {(isLoading ? [] : posts).map(({ id, caption, platforms, tags }, i) => (
          <div
            key={id}
            className="flex items-start gap-3 py-3 rounded-lg px-2 -mx-2 transition-colors duration-150 hover:bg-(--hover-subtle) cursor-pointer"
            style={{
              borderBottom:
                i < posts.length - 1
                  ? "1px solid var(--color-border)"
                  : "none",
            }}
          >
            <div
              className="size-10 rounded-md border border-[var(--color-border)] shrink-0 flex items-center justify-center overflow-hidden"
              style={{ background: "var(--color-dark4)" }}
            >
              {platforms.map((p) => {
                const Icon = PLATFORM_ICON[p];
                return (
                  <Icon
                    key={p}
                    className="size-5"
                    style={{
                      color: "var(--color-off-white)",
                      background: "var(--color-dark4)",
                      borderRadius: "4px",
                    }}
                  />
                );
              })}
            </div>

            <div className="flex-1 min-w-0">
              <p
                className="text-[13px] leading-snug mb-2 line-clamp-2"
                style={{ color: "var(--color-off-white)", fontFamily: "var(--font-sans)" }}
              >
                &ldquo;{caption}&rdquo;
              </p>
              <div className="flex items-center gap-1.5 flex-wrap">
                <div className="flex items-center gap-1 mr-0.5">
                  {platforms.map((p) => {
                    const Icon = PLATFORM_ICON[p];
                    return (
                      <Icon
                        key={p}
                        className="size-5"
                        style={{
                          color: "var(--color-off-white)",
                          background: "var(--color-dark4)",
                          borderRadius: "4px",
                          padding: "3px",
                        }}
                      />
                    );
                  })}
                </div>

                {tags
                  .filter((t) => AI_TAG_ICONS[t.label])
                  .map(({ label }) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={label}
                      src={AI_TAG_ICONS[label]}
                      alt={label}
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                  ))}

                {tags.map(({ label, color, bg, border }) => (
                  <span
                    key={label}
                    className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                    style={{
                      color,
                      background: bg,
                      border,
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {!isLoading && posts.length === 0 && (
          <Empty
            title="No recent posts yet."
            description="Your latest published or scheduled posts will appear here."
            py="py-8"
          />
        )}
      </div>
    </div>
  );
}
