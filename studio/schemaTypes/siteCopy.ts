import { defineArrayMember, defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";

// A single document holding the text on the Home and About pages and the "Our Work" section.
// An empty field shows the text bundled with the site, so field names must match DEFAULT_COPY
// in src/lib/default-copy.ts.
function line(name: string, title: string, description: string, group: string) {
  return defineField({ name, title, type: "string", description, group });
}

function paragraph(name: string, title: string, description: string, group: string) {
  return defineField({ name, title, type: "text", rows: 3, description, group });
}

function paragraphs(name: string, title: string, description: string, group: string) {
  return defineField({
    name,
    title,
    type: "array",
    of: [defineArrayMember({ type: "text", rows: 3 })],
    description: `${description} Each item is one paragraph; drag to reorder.`,
    group,
  });
}

function names(name: string, title: string, description: string, group: string) {
  return defineField({
    name,
    title,
    type: "array",
    of: [defineArrayMember({ type: "string" })],
    description: `${description} Shown in this order, separated by dots.`,
    group,
  });
}

export const siteCopy = defineType({
  name: "siteCopy",
  title: "Site Text",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "home", title: "Home", default: true },
    { name: "about", title: "About" },
    { name: "work", title: "Our Work" },
  ],
  fields: [
    line(
      "homeHeading",
      "Headline",
      "The big title at the top of the home page. Shown in capitals automatically.",
      "home",
    ),
    line("homeSubheading", "Subheading", "The line under the headline.", "home"),
    paragraph(
      "homeIntroLead",
      "Intro (large text)",
      "The large, centered paragraph just below the top photo.",
      "home",
    ),
    paragraph("homeIntroBody", "Intro (small text)", "The smaller paragraph under it.", "home"),
    line(
      "homeAboutTitle",
      "About teaser: title",
      "Left block in the gray band. Shown in capitals automatically.",
      "home",
    ),
    paragraph("homeAboutBody", "About teaser: text", "A sentence or two, linking to About.", "home"),
    line(
      "homeMissionTitle",
      "Mission teaser: title",
      "Right block in the gray band. Shown in capitals automatically.",
      "home",
    ),
    paragraph(
      "homeMissionBody",
      "Mission teaser: text",
      "A sentence or two, linking to About.",
      "home",
    ),
    paragraph(
      "homeSubstack",
      "Substack blurb",
      'Under "Stay in the loop. Subscribe to our Substack".',
      "home",
    ),

    line("aboutHeading", "About: title", "Left column under the top photo.", "about"),
    paragraphs("aboutBody", "About: opening", "Paragraphs before the bold line.", "about"),
    line("aboutHighlight", "About: bold line", 'The bold sentence, e.g. "That changes with All\'s Well."', "about"),
    paragraphs("aboutClosing", "About: closing", "Paragraphs after the bold line.", "about"),
    line("missionHeading", "Mission: title", "Right column under the top photo.", "about"),
    paragraphs("missionBody", "Mission: text", "The mission column.", "about"),

    paragraph(
      "workIntro",
      "Intro",
      'Opening line of "Our Work", shown on the home and interviews pages.',
      "work",
    ),
    names("workRecognizedBy", "Recognized by", "Publications and honors.", "work"),
    names("workBrands", "Brands", "Brands the interviewees work with.", "work"),
    paragraph("workSubstack", "Substack line", "The line above the two topics.", "work"),
    defineField({
      name: "workFocus",
      title: "Topics",
      type: "array",
      description: "What the interviews cover. Drag to reorder.",
      group: "work",
      of: [
        defineArrayMember({
          type: "object",
          name: "topic",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "body",
              title: "Text",
              type: "text",
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "title", subtitle: "body" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Site Text" }) },
});
