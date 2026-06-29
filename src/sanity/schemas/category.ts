import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      title: "Slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      title: "Description",
      rows: 3,
    }),
    defineField({
      name: "color",
      type: "string",
      title: "Badge Color",
      options: {
        list: [
          { title: "Purple", value: "purple" },
          { title: "Coral", value: "coral" },
          { title: "Green", value: "green" },
          { title: "Blue", value: "blue" },
        ],
        layout: "radio",
      },
    }),
  ],
  preview: {
    select: { title: "title" },
  },
});
