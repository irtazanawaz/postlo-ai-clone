import { groq } from "next-sanity";

// ── Reusable fragments ────────────────────────────────────────

const AUTHOR_FRAGMENT = groq`
  author-> {
    name,
    slug,
    image,
    role,
    bio,
    twitter,
    linkedin
  }
`;

const CATEGORY_FRAGMENT = groq`
  categories[]-> {
    title,
    slug,
    color
  }
`;

const SEO_FRAGMENT = groq`
  seo {
    metaTitle,
    metaDescription,
    ogImage,
    noIndex
  }
`;

const FEATURED_IMAGE_FRAGMENT = groq`
  featuredImage {
    asset->,
    alt,
    caption,
    hotspot,
    crop
  }
`;

// ── Card fields (listing pages — no body to keep payload small) ──

export const BLOG_CARD_FIELDS = groq`
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  readingTime,
  featured,
  tags,
  ${FEATURED_IMAGE_FRAGMENT},
  ${AUTHOR_FRAGMENT},
  ${CATEGORY_FRAGMENT}
`;

// ── Queries ───────────────────────────────────────────────────

export const BLOGS_QUERY = groq`
  *[_type == "blog" && defined(slug.current) && !(_id in path("drafts.**"))]
  | order(publishedAt desc)
  [$start...$end] {
    ${BLOG_CARD_FIELDS}
  }
`;

export const BLOGS_COUNT_QUERY = groq`
  count(*[_type == "blog" && defined(slug.current) && !(_id in path("drafts.**"))])
`;

export const BLOG_BY_SLUG_QUERY = groq`
  *[_type == "blog" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
    _id,
    _updatedAt,
    title,
    slug,
    excerpt,
    publishedAt,
    readingTime,
    featured,
    tags,
    body,
    ${FEATURED_IMAGE_FRAGMENT},
    ${AUTHOR_FRAGMENT},
    ${CATEGORY_FRAGMENT},
    ${SEO_FRAGMENT}
  }
`;

export const BLOG_SLUGS_QUERY = groq`
  *[_type == "blog" && defined(slug.current) && !(_id in path("drafts.**"))].slug.current
`;

export const FEATURED_BLOG_QUERY = groq`
  *[_type == "blog" && featured == true && !(_id in path("drafts.**"))]
  | order(publishedAt desc)[0] {
    ${BLOG_CARD_FIELDS}
  }
`;

export const BLOGS_BY_CATEGORY_QUERY = groq`
  *[_type == "blog"
    && defined(slug.current)
    && !(_id in path("drafts.**"))
    && $categorySlug in categories[]->slug.current
  ] | order(publishedAt desc) [$start...$end] {
    ${BLOG_CARD_FIELDS}
  }
`;

export const BLOGS_BY_CATEGORY_COUNT_QUERY = groq`
  count(*[_type == "blog"
    && defined(slug.current)
    && !(_id in path("drafts.**"))
    && $categorySlug in categories[]->slug.current
  ])
`;

export const BLOGS_BY_AUTHOR_QUERY = groq`
  *[_type == "blog"
    && defined(slug.current)
    && !(_id in path("drafts.**"))
    && author->slug.current == $authorSlug
  ] | order(publishedAt desc) [$start...$end] {
    ${BLOG_CARD_FIELDS}
  }
`;

export const RELATED_BLOGS_QUERY = groq`
  *[_type == "blog"
    && defined(slug.current)
    && !(_id in path("drafts.**"))
    && slug.current != $currentSlug
    && count(categories[@->slug.current in $categorySlugList]) > 0
  ] | order(publishedAt desc)[0...3] {
    ${BLOG_CARD_FIELDS}
  }
`;

export const CATEGORIES_QUERY = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    description,
    color,
    "postCount": count(*[_type == "blog" && references(^._id) && !(_id in path("drafts.**"))])
  }
`;

export const AUTHORS_QUERY = groq`
  *[_type == "author"] | order(name asc) {
    _id,
    name,
    slug,
    image,
    role,
    bio,
    "postCount": count(*[_type == "blog" && references(^._id) && !(_id in path("drafts.**"))])
  }
`;

export const BLOGS_SITEMAP_QUERY = groq`
  *[_type == "blog" && defined(slug.current) && !(_id in path("drafts.**"))]
  | order(publishedAt desc) {
    "slug": slug.current,
    _updatedAt
  }
`;

// Draft preview — uses serverClient, intentionally includes drafts
export const BLOG_DRAFT_QUERY = groq`
  *[_type == "blog" && slug.current == $slug][0] {
    _id,
    _updatedAt,
    title,
    slug,
    excerpt,
    publishedAt,
    body,
    ${FEATURED_IMAGE_FRAGMENT},
    ${AUTHOR_FRAGMENT},
    ${CATEGORY_FRAGMENT},
    ${SEO_FRAGMENT}
  }
`;
