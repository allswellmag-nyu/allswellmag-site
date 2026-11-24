// The site's text and contact links, shown until the "Site Text" document loads from Sanity (or if it can't be
// reached), and for any field an editor leaves empty. Field names must match
// studio/schemaTypes/siteCopy.ts. Keep this file free of imports: the seed script reads it too.
export const DEFAULT_COPY = {
  homeHeading: "The beauty & wellness media and networking organization at NYU",
  homeSubheading: "The first organization at NYU dedicated to the beauty and wellness industries.",
  homeIntroLead:
    "The beauty and wellness industries are worth trillions combined. Countless students want to build careers within them. The access most students have? Almost none.",
  homeIntroBody:
    "All's Well brings you straight to the founders, executives, and experts shaping these industries right now, so you know how to stand out, avoid mistakes, and build something lasting.",
  homeAboutTitle: "We saw a gap. We filled it.",
  homeAboutBody:
    "NYU has nearly 30,000 undergraduate students and, until now, no organization dedicated to the beauty and wellness industries. That changes with All's Well.",
  homeMissionTitle: "Your way in.",
  homeMissionBody:
    "All's Well gives NYU students a real foothold in the beauty and wellness industries before they graduate, through interviews, events, and community.",
  homeSubstack:
    "Get every new interview in your inbox: career pathways from industry professionals and honest perspectives on what actually works.",
  // The Behold.so JSON feed ID for @allswellmag (the last part of https://feeds.behold.so/<ID>).
  // Empty shows a "Follow us" link in place of the posts.
  instagramFeedId: "3HtlMu6u0u2I21gMfNkI",

  aboutHeading: "We saw a gap. We filled it.",
  aboutBody: [
    "NYU has nearly 30,000 undergraduate students — and until now, no organization dedicated to the beauty and wellness industries.",
    "The wellness industry is worth $6.8 trillion. The beauty industry is worth $625 billion. They're two of the fastest-growing, most dynamic industries in the world, yet NYU had no space for students who wanted to break into them. No club. No community. No pipeline.",
  ],
  aboutHighlight: "That changes with All's Well.",
  aboutClosing: [
    "Founded in Spring 2026 by Veronica DeMornay-O'Neal, All's Well is NYU's beauty and wellness media and networking organization. We connect ambitious students with real professionals, real opportunities, and real experience in the beauty and wellness space.",
  ],
  missionHeading: "Your way in.",
  missionBody: [
    "All's Well gives NYU students a real foothold in the beauty and wellness industries before they graduate.",
    "Through interviews, events, and community, we connect students directly with the founders, creators, and leaders shaping these industries right now. Whether you're building a career in journalism, marketing, brand strategy, or product development, All's Well is where that journey starts.",
  ],

  workIntro: "We've interviewed founders and professionals recognized by:",
  workRecognizedBy: [
    "Vogue Business",
    "Forbes 30 Under 30",
    "Time",
    "The Wall Street Journal",
    "Cosmopolitan",
  ],
  workBrands: [
    "L'Oréal Groupe",
    "Tarte Cosmetics",
    "Fazit Beauty",
    "e.l.f. Beauty",
    "ELLE Magazine",
    "M·A·C Cosmetics",
    "Naturium",
    "goop",
    "Tower 28 Beauty",
    "Tata Harper Skincare",
    "and more",
  ],
  // Logos for the names above, uploaded in the Studio. A name without a logo shows as text.
  brandLogos: [] as {
    _key: string;
    name: string;
    logo?: { asset?: { _ref: string }; alt?: string };
  }[],
  workSubstack: "Our interviews live on Substack and cover the two things readers come back for:",
  workFocus: [
    {
      _key: "careers",
      title: "Career pathways",
      body: "How industry professionals broke in, built their careers, and what they wish they'd known.",
    },
    {
      _key: "efficacy",
      title: "Product and treatment efficacy",
      body: "Honest, informed perspectives on what actually works.",
    },
  ] as { _key: string; title: string; body: string }[],

  getInvolvedHeading: "Get involved with All's Well",
  getInvolvedSubheading: "Connecting students with industry professionals",
  getInvolvedCoffeeChatButton: "COFFEE CHAT WITH US",
  getInvolvedInterestFormButton: "SUBMIT INTEREST FORM",
  getInvolvedWriteTitle: "WRITE WITH US",
  getInvolvedWriteBody:
    "Interview the founders, executives, and experts shaping beauty and wellness, and publish your pieces on the All's Well Substack. No experience needed: we'll help you land your first interview.",
  getInvolvedEventsTitle: "COME TO OUR EVENTS",
  getInvolvedEventsBody:
    "Panels, workshops, and meetups that put you in the room with the people building these industries. Our first events are coming soon, so subscribe to hear about them first.",
  getInvolvedChatTitle: "COFFEE CHAT WITH OUR E\u2011BOARD",
  getInvolvedChatBody:
    "Meet a member of our e-board one-on-one to talk about the industry, open roles, and how you can get involved.",
  getInvolvedJoinHeading: "Ready to join?",
  getInvolvedJoinCoffeeChatButton: "COFFEE CHAT FORM",
  getInvolvedEmailPrompt: "Questions? Email us at",
  getInvolvedCoffeeChatUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfun1sOKZ_4rfhKR78RkqzwqCRPFLdHxfdCwqehJ-ahGoQsQQ/viewform",
  getInvolvedInterestFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSd-moi2vRlD51W9IElUo22wNV1Ghs4N6CHNHUOPYsIIGn4SbA/viewform?usp=header",
  contactEmail: "allswellmag@gmail.com",
};

export type SiteCopy = typeof DEFAULT_COPY;
