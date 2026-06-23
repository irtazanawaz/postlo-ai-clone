import { defineField, defineType } from "sanity";

export const blog = defineType({
  name: "blog",
  title: "Blog Post",
  type: "document",
  fields: [
    // ── Core ──────────────────────────────────────────────
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      validation: (r) => r.required().max(100),
    }),
    defineField({
      name: "slug",
      type: "slug",
      title: "Slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      type: "text",
      rows: 3,
      title: "Excerpt",
      description: "Short summary shown in listings and search results.",
      validation: (r) => r.required().max(200),
    }),
    defineField({
      name: "featuredImage",
      type: "image",
      title: "Featured Image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alt text",
          validation: (r) => r.required(),
        },
        { name: "caption", type: "string", title: "Caption" },
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "body",
      type: "blockContent",
      title: "Body",
      validation: (r) => r.required(),
    }),

    // ── Taxonomy ──────────────────────────────────────────
    defineField({
      name: "author",
      type: "reference",
      to: [{ type: "author" }],
      title: "Author",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "categories",
      type: "array",
      title: "Categories",
      of: [{ type: "reference", to: [{ type: "category" }] }],
    }),
    defineField({
      name: "tags",
      type: "array",
      title: "Tags",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),

    // ── Dates ─────────────────────────────────────────────
    defineField({
      name: "publishedAt",
      type: "datetime",
      title: "Published At",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),

    // ── Flags ─────────────────────────────────────────────
    defineField({
      name: "featured",
      type: "boolean",
      title: "Featured Post",
      description: "Show this post in the featured/hero section.",
      initialValue: false,
    }),
    defineField({
      name: "readingTime",
      type: "number",
      title: "Reading Time (minutes)",
      description: "Leave blank to auto-calculate.",
    }),

    // ── SEO ───────────────────────────────────────────────
    defineField({
      name: "seo",
      type: "seoFields",
      title: "SEO",
    }),
  ],
  orderings: [
    {
      title: "Published (newest first)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
    {
      title: "Published (oldest first)",
      name: "publishedAtAsc",
      by: [{ field: "publishedAt", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      author: "author.name",
      media: "featuredImage",
      publishedAt: "publishedAt",
    },
    prepare({ title, author, media, publishedAt }) {
      return {
        title,
        subtitle: `${author ?? "No author"} · ${
          publishedAt
            ? new Date(publishedAt).toLocaleDateString()
            : "Draft"
        }`,
        media,
      };
    },
  },
});
