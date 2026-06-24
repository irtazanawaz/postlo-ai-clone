import { defineField, defineType } from "sanity";

export const seoFields = defineType({
  name: "seoFields",
  title: "SEO",
  type: "object",
  fields: [
    defineField({
      name: "metaTitle",
      type: "string",
      title: "Meta Title",
      description: "Overrides the post title in search results. Ideal: 50–60 characters.",
      validation: (r) => r.max(60).warning("Keep under 60 characters for best results"),
    }),
    defineField({
      name: "metaDescription",
      type: "text",
      rows: 3,
      title: "Meta Description",
      description: "Ideal: 150–160 characters.",
      validation: (r) => r.max(160).warning("Keep under 160 characters for best results"),
    }),
    defineField({
      name: "ogImage",
      type: "image",
      title: "OG Image (1200×630)",
      description: "Overrides the featured image for social sharing previews.",
      options: { hotspot: true },
    }),
    defineField({
      name: "noIndex",
      type: "boolean",
      title: "No Index",
      description: "Prevent search engines from indexing this post.",
      initialValue: false,
    }),
  ],
});
