import { useEffect, useState } from "react";
import { createClient } from "@sanity/client";
import {
  createImageUrlBuilder,
  type SanityImageObject,
  type SanityImageSource,
} from "@sanity/image-url";
import { DEFAULT_COPY, type SiteCopy } from "@/lib/default-copy";

// Content is edited by the e-board in Sanity Studio (see studio/). The dataset is public,
// so the site reads published documents straight from Sanity's CDN with no token.
const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
  dataset: import.meta.env.VITE_SANITY_DATASET ?? "production",
  apiVersion: "2025-02-19",
  useCdn: true,
});

const builder = createImageUrlBuilder(client);

export type SanityImage = SanityImageSource & { alt?: string };

export type Interview = {
  _id: string;
  title: string;
  author?: string;
  url?: string;
  publishedAt?: string;
  hidden?: boolean;
  cover: (SanityImageObject & { alt?: string }) | null;
};

export type EBoardMember = {
  _id: string;
  name: string;
  position: string;
  email?: string;
  bio?: string;
  photo: SanityImage;
};

// Field names of the single "Page Photos" document (studio/schemaTypes/pagePhotos.ts).
export type PagePhotoSlot =
  "homeHero" | "aboutHero" | "eventsHero" | "interviewsHero" | "eboardGroup" | "getInvolved";

export type PagePhoto = SanityImageObject & { alt?: string };

export type PagePhotos = Partial<Record<PagePhotoSlot, PagePhoto>>;

// Covers come without their crop and hotspot: they have the interviewee's name baked in,
// so they're always shown whole, even if an editor saved a crop before the tool was removed.
const interviewFields = `_id, title, author, url, publishedAt, hidden, "cover": cover{ asset, alt }`;

export const QUERIES = {
  // Hidden interviews are included so they can also hide their Substack post (src/lib/interviews.ts).
  interviews: `*[_type == "interview"] | order(publishedAt desc, orderRank) { ${interviewFields} }`,
  eboard: `*[_type == "eboardMember" && active != false] | order(orderRank) { _id, name, position, email, bio, photo }`,
  pagePhotos: `*[_id == "pagePhotos"][0] { homeHero, aboutHero, eventsHero, interviewsHero, eboardGroup, getInvolved }`,
  siteCopy: `*[_id == "siteCopy"][0]`,
} as const;

// Props for an <img> of a Sanity image cropped to `aspect` (width / height), honoring the
// hotspot editors set in the Studio. Sanity's CDN resizes and picks webp/avif per browser.
export function sanityImg(
  image: SanityImage,
  aspect: number,
  sizes = "(min-width: 768px) 33vw, 100vw",
) {
  const url = (w: number) =>
    builder
      .image(image)
      .width(w)
      .height(Math.round(w / aspect))
      .fit("crop")
      .auto("format")
      .url();
  return {
    src: url(800),
    srcSet: [400, 800, 1200].map((w) => `${url(w)} ${w}w`).join(", "),
    sizes,
  };
}

// Props for an <img> of a Sanity image that fills a frame of any shape with object-cover
// (heroes change shape between phones and laptops, so a fixed-aspect crop won't do). The CDN
// applies the editor's crop, and the hotspot becomes the object-position so it stays in view.
export function sanityCoverImg(image: PagePhoto, sizes: string) {
  const url = (w: number) => builder.image(image).width(w).fit("max").auto("format").url();
  return {
    src: url(1280),
    srcSet: [640, 960, 1280, 1920, 2560].map((w) => `${url(w)} ${w}w`).join(", "),
    sizes,
    style: { objectPosition: hotspotPosition(image) },
  };
}

// URL of a logo at `height` CSS pixels (2x for sharp screens). SVGs are served as uploaded,
// since resizing would turn them into bitmaps.
export function sanityLogoUrl(image: SanityImageObject, height: number) {
  const ref = (image.asset as { _ref?: string } | undefined)?._ref ?? "";
  if (ref.endsWith("-svg")) return builder.image(image).url();
  return builder
    .image(image)
    .height(height * 2)
    .fit("max")
    .auto("format")
    .url();
}

// The hotspot is stored relative to the uncropped original; re-measure it within the crop.
function hotspotPosition({ hotspot, crop }: PagePhoto) {
  if (!hotspot) return "50% 50%";
  const { top = 0, bottom = 0, left = 0, right = 0 } = crop ?? {};
  const pct = (n: number) => `${Math.round(Math.min(1, Math.max(0, n)) * 100)}%`;
  return `${pct((hotspot.x - left) / (1 - left - right))} ${pct((hotspot.y - top) / (1 - top - bottom))}`;
}

// Results are cached for the page session so moving between pages doesn't re-show loading states.
const cache = new Map<string, unknown>();

export function useSanityQuery<T>(query: string) {
  const [data, setData] = useState<T | undefined>(() => cache.get(query) as T | undefined);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    client
      .fetch<T>(query)
      .then((result) => {
        cache.set(query, result);
        if (!cancelled) setData(result);
      })
      .catch((err) => {
        console.error(err);
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [query]);

  return { data, error, loading: data === undefined && !error };
}

// The site's text from the "Site Text" document, with the bundled copy filling any gaps.
// Layout holds the page until this has loaded, so pages never flash the old text.
export function useSiteCopy(): SiteCopy {
  const { data } = useSanityQuery<Partial<SiteCopy> | null>(QUERIES.siteCopy);
  const copy = { ...DEFAULT_COPY };
  for (const [key, value] of Object.entries(data ?? {})) {
    const empty = value == null || value === "" || (Array.isArray(value) && value.length === 0);
    if (key in copy && !empty) Object.assign(copy, { [key]: value });
  }
  return copy;
}
