import { useEffect, useState } from "react";
import type { SanityImageObject } from "@sanity/image-url";
import type { InterviewsResponse, SubstackPost } from "../../api/interviews";
import { QUERIES, useSanityQuery, type Interview } from "@/lib/sanity";

// One card in the interview feed. New posts come straight from Substack (api/interviews.ts);
// the interviews entered in Sanity add their cover descriptions and fill in older posts.
export type FeedItem = {
  key: string;
  title: string;
  subtitle: string | null;
  author: string | null;
  // Plain text for site search beyond the title: the cover description. Search adds each post's
  // full text separately (useInterviewText).
  searchText: string | null;
  url: string | null;
  publishedAt: string | null; // a Sanity date ("2026-03-11") or a Substack UTC timestamp
  cover: FeedCover | null;
};

export type FeedCover = { alt: string } & ({ sanity: SanityImageObject } | { src: string });

// Substack links can differ in "www.", a trailing slash or tracking parameters.
export function urlKey(url: string | null | undefined) {
  if (!url) return null;
  try {
    const { hostname, pathname } = new URL(url);
    return `${hostname.replace(/^www\./, "")}${pathname.replace(/\/+$/, "")}`.toLowerCase();
  } catch {
    return url.trim().toLowerCase();
  }
}

// Interviews are dated by the day in New York, where All's Well publishes. Sanity stores that
// day; Substack stores a UTC time, which can already be the next day.
const newYorkDay = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" });
const displayDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function interviewDay(publishedAt: string) {
  return publishedAt.length === 10 ? publishedAt : newYorkDay.format(new Date(publishedAt));
}

export function formatInterviewDate(publishedAt: string) {
  return displayDate.format(new Date(`${interviewDay(publishedAt)}T00:00:00Z`));
}

export function fromSanity(doc: Interview): FeedItem {
  return {
    key: doc._id,
    title: doc.title,
    subtitle: null,
    author: doc.author ?? null,
    searchText: doc.cover?.alt ?? null,
    url: doc.url ?? null,
    publishedAt: doc.publishedAt ?? null,
    cover: doc.cover?.asset ? { sanity: doc.cover, alt: doc.cover.alt ?? "" } : null,
  };
}

// Substack wins for every post it returns. Hiding a Sanity interview also hides the Substack
// post with the same link. Sanity interviews that aren't on Substack fill in only before
// Substack's oldest post. Substack has no cover descriptions, so a post without a matching
// Sanity interview gets alt="": its title, right beside the cover, already names the link.
export function mergeInterviews(docs: Interview[], posts: SubstackPost[]): FeedItem[] {
  const visible = docs.filter((doc) => !doc.hidden);
  if (!posts.length) return visible.map(fromSanity);

  const hidden = new Set(docs.filter((doc) => doc.hidden).map((doc) => urlKey(doc.url)));
  const alts = new Map(visible.map((doc) => [urlKey(doc.url), doc.cover?.alt]));
  const onSubstack = new Set(posts.map((post) => urlKey(post.url)));
  const oldest = posts.map((post) => interviewDay(post.publishedAt)).sort()[0] ?? "";

  const fromSubstack = posts
    .filter((post) => !hidden.has(urlKey(post.url)))
    .map((post): FeedItem => ({
      key: post.url,
      title: post.title,
      subtitle: post.subtitle,
      author: post.author,
      searchText: [alts.get(urlKey(post.url)), post.text].filter(Boolean).join(" ") || null,
      url: post.url,
      publishedAt: post.publishedAt,
      cover: post.coverImageUrl
        ? { src: post.coverImageUrl, alt: alts.get(urlKey(post.url)) ?? "" }
        : null,
    }));
  const older = visible.filter(
    (doc) =>
      !onSubstack.has(urlKey(doc.url)) && doc.publishedAt && interviewDay(doc.publishedAt) < oldest,
  );
  return [...fromSubstack, ...older.map(fromSanity)];
}

// Props for an <img> of a Substack cover. Substack's image CDN resizes it, like Sanity's does.
export function substackImg(src: string, sizes: string) {
  const url = (w: number) =>
    `https://substackcdn.com/image/fetch/w_${w},c_limit,f_auto,q_auto:best,fl_progressive:steep/${encodeURIComponent(src)}`;
  return {
    src: url(800),
    srcSet: [400, 800, 1200, 1600].map((w) => `${url(w)} ${w}w`).join(", "),
    sizes,
  };
}

// Substack's posts, fetched once per page session. null means there are none to show: the
// function failed or found nothing, or isn't running (`npm run dev` has no /api; `vercel dev`
// does). The site then shows the Sanity interviews alone.
let substackRequest: Promise<SubstackPost[] | null> | undefined;
let substackPosts: SubstackPost[] | null | undefined;

function loadSubstackPosts() {
  substackRequest ??= fetch("/api/interviews", { signal: AbortSignal.timeout(4000) })
    .then((res) => {
      if (!res.ok) throw new Error(`/api/interviews answered ${res.status}`);
      return res.json() as Promise<InterviewsResponse>;
    })
    .then(({ posts }) => (posts.length ? posts : null))
    .catch((err) => {
      console.warn("Substack posts unavailable; showing the Sanity interviews only.", err);
      return null;
    })
    .then((posts) => (substackPosts = posts));
  return substackRequest;
}

// Every interview to show, newest first. If Sanity can't load, Substack's posts show alone,
// without Sanity's hidden flags or cover descriptions.
export function useInterviews() {
  const sanity = useSanityQuery<Interview[]>(QUERIES.interviews);
  const [posts, setPosts] = useState(substackPosts);

  useEffect(() => {
    let cancelled = false;
    void loadSubstackPosts().then((result) => {
      if (!cancelled) setPosts(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Wait for both, so the featured card doesn't change under the reader.
  if (posts === undefined || sanity.loading) return { data: undefined, error: false };
  if (sanity.error && !posts) return { data: undefined, error: true };
  return { data: mergeInterviews(sanity.data ?? [], posts ?? []), error: false };
}

// Every Substack post's full text, keyed by urlKey, for site search. Requested only when search
// opens; empty while loading or if it fails (search then covers titles, subtitles and bylines).
let textRequest: Promise<Map<string, string>> | undefined;

function loadInterviewText() {
  textRequest ??= fetch("/api/interviews?text=1", { signal: AbortSignal.timeout(20000) })
    .then((res) => {
      if (!res.ok) throw new Error(`/api/interviews?text=1 answered ${res.status}`);
      return res.json() as Promise<InterviewsResponse>;
    })
    .then(
      ({ posts }) =>
        new Map(posts.flatMap((post) => (post.text ? [[urlKey(post.url) ?? "", post.text]] : []))),
    )
    .catch((err) => {
      console.warn("Interview text unavailable; search covers titles only.", err);
      textRequest = undefined; // try again next time search opens
      return new Map<string, string>();
    });
  return textRequest;
}

export function useInterviewText() {
  const [texts, setTexts] = useState<Map<string, string>>(() => new Map());
  useEffect(() => {
    let cancelled = false;
    void loadInterviewText().then((result) => {
      if (!cancelled) setTexts(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return texts;
}
