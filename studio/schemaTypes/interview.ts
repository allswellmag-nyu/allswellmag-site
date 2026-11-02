import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import { DocumentsIcon } from "@sanity/icons/Documents";

// Substack / Open Graph preview shape (1200×630).
const COVER_RATIO = 1200 / 630;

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
      description:
        "Upload the Substack cover as is (1200×630, or any 1.91:1 image). It's shown uncropped, so the name and title on it stay readable.",
      // No hotspot/crop tool: the covers have the interviewee's name baked in, and any crop
      // would cut it off. The site also ignores crops saved before this was turned off.
      validation: (rule) => [
        rule.required(),
        rule
          .custom((value: { asset?: { _ref?: string } } | undefined) => {
            // Asset ids carry the size, e.g. "image-<hash>-1042x546-png".
            const match = /-(\d+)x(\d+)-/.exec(value?.asset?._ref ?? "");
            if (!match) return true;
            const ratio = Number(match[1]) / Number(match[2]);
            return Math.abs(ratio / COVER_RATIO - 1) <= 0.05
              ? true
              : `This image is ${match[1]}×${match[2]}. Substack covers are 1200×630 (1.91:1); other shapes get trimmed at the edges on the site.`;
          })
          .warning(),
      ],
      fields: [
        defineField({
          name: "alt",
          title: "Image description",
          type: "string",
          description:
            'Type the text on the cover, e.g. "An interview with Tess Koo, Celestial Skin + Beauty Founder". Screen readers can\'t read words inside the image.',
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
