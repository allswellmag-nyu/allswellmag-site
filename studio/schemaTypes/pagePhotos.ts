import { defineField, defineType } from "sanity";
import { ImagesIcon } from "@sanity/icons/Images";

// A single document holding the big photos on each page. An empty field shows the photo
// bundled with the site, so field names must match PagePhotoSlot in src/lib/sanity.ts.
function photo(name: string, title: string, where: string) {
  return defineField({
    name,
    title,
    type: "image",
    description: `${where} The frame changes shape between phones and laptops: click the crop icon and drag the circle onto what must always stay in view. Remove the photo to go back to the original.`,
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Image description",
        type: "string",
        description: 'Describe the photo for screen readers, e.g. "Woman smiling in a studio".',
        validation: (rule) => rule.required(),
      }),
    ],
  });
}

export const pagePhotos = defineType({
  name: "pagePhotos",
  title: "Page Photos",
  type: "document",
  icon: ImagesIcon,
  fields: [
    photo("homeHero", "Home", "Right half of the top of the home page."),
    photo("aboutHero", "About", 'Wide banner behind "Welcome to All\'s Well".'),
    photo("eventsHero", "Events", 'Wide banner behind "What is happening at All\'s Well".'),
    photo(
      "interviewsHero",
      "Interviews",
      'Short, wide banner behind "Read all our interviews on Substack". The title sits on the left, so a light left side keeps it readable.',
    ),
    photo("eboardGroup", "E-Board", "Next to the coffee chat form at the bottom of the E-Board page."),
    photo("getInvolved", "Get Involved", "Right half of the top of the Get Involved page."),
  ],
  preview: { prepare: () => ({ title: "Page Photos" }) },
});
