import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import { UserIcon } from "@sanity/icons/User";

export const eboardMember = defineType({
  name: "eboardMember",
  title: "E-Board Member",
  type: "document",
  icon: UserIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "position",
      title: "Position",
      type: "string",
      description: 'e.g. "Editor-in-Chief"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      description: "Optional. Shown next to the name.",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "bio",
      title: "Short bio",
      type: "text",
      rows: 3,
      description: 'e.g. "Junior at Stern studying Finance and Management"',
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      description: "Cropped to a tall 4:5 frame. Click the crop icon to center the face.",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: "alt",
          title: "Image description",
          type: "string",
          description: "Optional. Defaults to the member's name.",
        }),
      ],
    }),
    defineField({
      name: "active",
      title: "Show on the site",
      type: "boolean",
      description: "Turn off when someone graduates or leaves, instead of deleting them.",
      initialValue: true,
    }),
    orderRankField({ type: "eboardMember" }),
  ],
  preview: {
    select: { title: "name", subtitle: "position", media: "photo", active: "active" },
    prepare: ({ title, subtitle, media, active }) => ({
      title: active === false ? `(Hidden) ${title}` : title,
      subtitle,
      media,
    }),
  },
});
