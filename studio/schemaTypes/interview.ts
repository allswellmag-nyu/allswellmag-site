import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import { DocumentsIcon } from "@sanity/icons/Documents";

export const interview = defineType({
  name: "interview",
  title: "Interview",
  type: "document",
  icon: DocumentsIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: 'Shown under the cover, e.g. "Jane Doe: Building a Clean Beauty Brand".',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "string",
      description: "Who wrote or ran the interview. Shown on the home page.",
    }),
    defineField({
      name: "cover",
      title: "Cover image",
      type: "image",
      description: "Cropped to a tall 4:5 frame. Click the crop icon to choose the focus point.",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: "alt",
          title: "Image description",
          type: "string",
          description: 'Describe the photo for screen readers, e.g. "Woman smiling in a studio".',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "url",
      title: "Substack link",
      type: "url",
      description: "Link to the interview on Substack.",
      validation: (rule) => rule.required().uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "publishedAt",
      title: "Published date",
      type: "date",
      description: "The three newest interviews appear on the home page.",
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hidden",
      title: "Hide from the site",
      type: "boolean",
      description: "Turn on to take this interview down without deleting it.",
      initialValue: false,
    }),
    orderRankField({ type: "interview" }),
  ],
  preview: {
    select: { title: "title", subtitle: "author", media: "cover", hidden: "hidden" },
    prepare: ({ title, subtitle, media, hidden }) => ({
      title: hidden ? `(Hidden) ${title}` : title,
      subtitle,
      media,
    }),
  },
});
