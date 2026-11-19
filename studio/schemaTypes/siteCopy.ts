import { defineArrayMember, defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { DEFAULT_COPY } from "../../src/lib/default-copy";

// A single document holding the text on the Home, About and Get Involved pages, the "Our Work"
// section, and the contact email and form links.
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

// Fields for sections taken off the site (Nov 2026). Hidden rather than removed so saved text
// stays in the dataset without "unknown field" warnings, and can come back by deleting this.
const RETIRED = new Set([
  "homeAboutTitle",
  "homeAboutBody",
  "homeMissionTitle",
  "homeMissionBody",
  "getInvolvedJoinCoffeeChatButton",
  "workIntro",
]);

// Get Involved fields start empty, so show the bundled text (src/lib/default-copy.ts) as a
// placeholder. Text boxes get enough rows to show all of it.
function showDefault<T extends { name: string; type: string; description?: string; rows?: number }>(
  field: T,
): T {
  const value = (DEFAULT_COPY as Record<string, unknown>)[field.name];
  if (typeof value !== "string")
    throw new Error(`No default text for Site Text field "${field.name}"`);
  const rows = Math.max(field.rows ?? 0, value.split("\n").length + Math.ceil(value.length / 60));
  return {
    ...field,
    ...(field.type === "text" ? { rows } : {}),
    placeholder: value,
    description: `${field.description} Leave empty to keep the text shown here.`,
  };
}

const fields = [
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
      "Newsletter blurb",
      'Under "Stay in the loop" at the bottom of the home page, above the subscribe button.',
      "home",
    ),
    defineField({
      name: "instagramFeedId",
      title: "Instagram feed ID",
      type: "string",
      description:
        "Feed ID from behold.so for the live @allswellmag grid on the home page (the part after feeds.behold.so/). New posts appear on their own. Leave empty to use the feed built into the site.",
      group: "home",
      validation: (rule) => rule.regex(/^[A-Za-z0-9]+$/, { name: "feed ID (letters and numbers)" }),
    }),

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
    defineField({
      name: "brandLogos",
      title: "Logos",
      type: "array",
      description:
        'Logos for the publications and brands above, shown on the home and interviews pages. The name must match the list above (e.g. "Tarte Cosmetics"). Use a transparent PNG or SVG. A name without a logo shows as text.',
      group: "work",
      of: [
        defineArrayMember({
          type: "object",
          name: "brandLogo",
          fields: [
            defineField({
              name: "name",
              title: "Name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "logo",
              title: "Logo",
              type: "image",
              options: { accept: "image/svg+xml,image/png,image/webp" },
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "name", media: "logo" } },
        }),
      ],
    }),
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

    showDefault(
      line(
        "getInvolvedHeading",
        "Headline",
        "The big title at the top of the page. Shown in capitals automatically.",
        "getInvolved",
      ),
    ),
    showDefault(
      line("getInvolvedSubheading", "Subheading", "The line under the headline.", "getInvolved"),
    ),
    showDefault(
      line(
        "getInvolvedCoffeeChatButton",
        "Top button: coffee chat",
        "Label of the coffee chat buttons on this page and the E-Board page.",
        "getInvolved",
      ),
    ),
    showDefault(
      line(
        "getInvolvedInterestFormButton",
        "Top button: interest form",
        "Label of the interest form buttons, e.g. SUBMIT INTEREST FORM.",
        "getInvolved",
      ),
    ),
    showDefault(
      line(
        "getInvolvedWriteTitle",
        "Write with us: title",
        "First card under Ways to get involved.",
        "getInvolved",
      ),
    ),
    showDefault(
      paragraph(
        "getInvolvedWriteBody",
        "Write with us: text",
        "Leave a blank line between paragraphs.",
        "getInvolved",
      ),
    ),
    showDefault(
      line(
        "getInvolvedEventsTitle",
        "Events: title",
        "Second card under Ways to get involved.",
        "getInvolved",
      ),
    ),
    showDefault(
      paragraph(
        "getInvolvedEventsBody",
        "Events: text",
        "Leave a blank line between paragraphs.",
        "getInvolved",
      ),
    ),
    showDefault(
      line(
        "getInvolvedChatTitle",
        "Coffee chat: title",
        "Third card under Ways to get involved.",
        "getInvolved",
      ),
    ),
    showDefault(
      paragraph(
        "getInvolvedChatBody",
        "Coffee chat: text",
        "Leave a blank line between paragraphs.",
        "getInvolved",
      ),
    ),
    showDefault(
      line(
        "getInvolvedJoinHeading",
        "Closing title",
        'The title near the bottom, e.g. "Ready to join?". Shown in capitals automatically.',
        "getInvolved",
      ),
    ),
    showDefault(
      line(
        "getInvolvedJoinCoffeeChatButton",
        "Closing button: coffee chat",
        "Label of the coffee chat button under the closing title.",
        "getInvolved",
      ),
    ),
    showDefault(
      line(
        "getInvolvedEmailPrompt",
        "Email line",
        "Text shown before the contact email at the bottom of the page.",
        "getInvolved",
      ),
    ),
    showDefault(
      defineField({
        name: "getInvolvedCoffeeChatUrl",
        title: "Coffee chat form link",
        type: "string",
        description: "Full link to the Google Form. Also used by the button on the E-Board page.",
        group: "getInvolved",
        validation: (rule) =>
          rule.regex(/^https:\/\/\S+$/, { name: "link starting with https://" }),
      }),
    ),
    showDefault(
      defineField({
        name: "getInvolvedInterestFormUrl",
        title: "Interest form link",
        type: "string",
        description: "Full link to the Google Form behind the interest form button.",
        group: "getInvolved",
        validation: (rule) =>
          rule.regex(/^https:\/\/\S+$/, { name: "link starting with https://" }),
      }),
    ),
    showDefault(
      defineField({
        name: "contactEmail",
        title: "Contact email",
        type: "string",
        description: "Shown on this page and behind the mail icon in the header and footer.",
        group: "getInvolved",
        validation: (rule) =>
          rule.regex(/^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/, { name: "email address" }),
      }),
    ),
];

export const siteCopy = defineType({
  name: "siteCopy",
  title: "Site Text",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "home", title: "Home", default: true },
    { name: "about", title: "About" },
    { name: "work", title: "Our Work" },
    { name: "getInvolved", title: "Get Involved" },
  ],
  fields: fields.map((field) => (RETIRED.has(field.name) ? { ...field, hidden: true } : field)),
  preview: { prepare: () => ({ title: "Site Text" }) },
});
