import { defineArrayMember, defineField, defineType } from "sanity";

const topics = ["Development", "Design", "AI", "Mobile", "Cloud & DevOps", "Data"];

/** A blog post. The required fields are the ones search engines need. */
export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => [rule.required(), rule.max(70).warning("Google may cut off long titles.")] }),
    defineField({ name: "slug", title: "Web address", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "excerpt", title: "Summary", type: "text", rows: 3, description: "One or two sentences that answer the title. Shown in lists and search results.", validation: (rule) => [rule.required(), rule.max(160).warning("Search results show about 160 characters.")] }),
    defineField({ name: "lead", title: "Short answer", type: "text", rows: 2, description: "Shown lighter, after the summary, at the top of the article." }),
    defineField({ name: "cover", title: "Cover picture", type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "What the picture shows", type: "string", validation: (rule) => rule.required() })], validation: (rule) => rule.required() }),
    defineField({ name: "publishedAt", title: "Publish date", type: "datetime", description: "A future date keeps the post hidden until then.", initialValue: () => new Date().toISOString(), validation: (rule) => rule.required() }),
    defineField({ name: "author", type: "string", initialValue: "SpotFlair team", validation: (rule) => rule.required() }),
    defineField({ name: "topic", type: "string", options: { list: topics }, validation: (rule) => rule.required() }),
    defineField({ name: "tags", type: "array", of: [defineArrayMember({ type: "string" })], options: { layout: "tags" } }),
    defineField({
      name: "body",
      title: "Article",
      type: "array",
      validation: (rule) => rule.required(),
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Section heading", value: "h2" },
            { title: "Small heading", value: "h3" },
          ],
        }),
        defineArrayMember({ type: "figure" }),
        defineArrayMember({ type: "imagePair" }),
        defineArrayMember({ type: "quote" }),
      ],
    }),
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "topic", media: "cover" } },
});
