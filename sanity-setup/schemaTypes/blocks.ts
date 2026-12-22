import { defineField, defineType } from "sanity";

export const figure = defineType({
  name: "figure",
  title: "Picture",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({ name: "alt", title: "What the picture shows", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "caption", title: "Caption", type: "string" }),
  ],
});

export const imagePair = defineType({
  name: "imagePair",
  title: "Two pictures side by side",
  type: "object",
  fields: [
    defineField({ name: "left", type: "figure" }),
    defineField({ name: "right", type: "figure" }),
  ],
});

export const quote = defineType({
  name: "quote",
  title: "Quote",
  type: "object",
  fields: [
    defineField({ name: "lead", title: "Main sentence", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "rest", title: "Second sentence (shown lighter)", type: "string" }),
  ],
});
