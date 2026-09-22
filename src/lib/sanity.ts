import { useEffect, useState } from "react";
import { createClient } from "@sanity/client";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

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
  cover: SanityImage;
};

export type EBoardMember = {
  _id: string;
  name: string;
  position: string;
  email?: string;
  bio?: string;
  photo: SanityImage;
};

const interviewFields = `_id, title, author, url, cover`;

export const QUERIES = {
  interviews: `*[_type == "interview" && hidden != true] | order(orderRank) { ${interviewFields} }`,
  latestInterviews: `*[_type == "interview" && hidden != true] | order(publishedAt desc, orderRank)[0...3] { ${interviewFields} }`,
  eboard: `*[_type == "eboardMember" && active != false] | order(orderRank) { _id, name, position, email, bio, photo }`,
} as const;

// Props for an <img> of a Sanity image cropped to `aspect` (width / height), honoring the
// hotspot editors set in the Studio. Sanity's CDN resizes and picks webp/avif per browser.
export function sanityImg(image: SanityImage, aspect: number) {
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
    sizes: "(min-width: 768px) 33vw, 100vw",
  };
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
