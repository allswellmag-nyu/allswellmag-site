// GET /api/interviews: the newest posts on the All's Well Substack, normalized for the
// interview cards. The site merges them with the interviews in Sanity (src/lib/interviews.ts).
//
// Sources, in order: Substack's archive API (unofficial, but it has every byline and the
// subtitle), then the RSS feed (official, but only the first byline and no subtitle). If both
// fail, the response is an empty list and the site shows the Sanity interviews alone.
// Vercel's CDN caches the response, so Substack sees a few requests an hour at most.

const PUBLICATION = "https://allswellmag.substack.com";

// Set to a Substack section's slug (e.g. "interviews") to list only posts in that section.
// RSS has no section info, so while this is set the RSS fallback is skipped.
const SECTION_SLUG: string | null = null;

const MAX_PAGES = 10; // The archive API returns 12 posts a page.
const TIMEOUT_MS = 5000;
const USER_AGENT = "AllsWellSite/1.0 (+https://www.allswellmag.com)";

const CACHE_OK = "public, max-age=0, s-maxage=900, stale-while-revalidate=86400";
// Failures still answer 200 with no posts: Vercel's CDN doesn't cache 5xx responses, and a
// short cache stops every visitor from retrying Substack during an outage.
const CACHE_FAILED = "public, max-age=0, s-maxage=60";

export type SubstackPost = {
  title: string;
  url: string;
  coverImageUrl: string | null;
  publishedAt: string; // ISO timestamp, UTC
  author: string | null;
  subtitle: string | null;
};

export type InterviewsResponse = {
  source: "archive" | "rss" | null;
  posts: SubstackPost[];
};

type ArchivePost = {
  title?: string;
  subtitle?: string | null;
  canonical_url?: string;
  post_date?: string;
  cover_image?: string | null;
  section_slug?: string | null;
  publishedBylines?: { name?: string }[];
};

const bylines = new Intl.ListFormat("en", { type: "conjunction" });

const clean = (text: string | null | undefined) => text?.replace(/\s+/g, " ").trim() || null;

async function get(url: string) {
  const res = await fetch(url, {
    headers: { "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res;
}

async function fromArchive(): Promise<SubstackPost[]> {
  const posts: SubstackPost[] = [];
  let cursor: string | null = null;
  for (let page = 0; page < MAX_PAGES; page++) {
    const url = `${PUBLICATION}/api/v1/archive?sort=new${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`;
    const body = (await (await get(url)).json()) as { posts?: ArchivePost[]; nextCursor?: string };
    if (!Array.isArray(body.posts)) throw new Error("archive response has no posts list");
    for (const post of body.posts) {
      const title = clean(post.title);
      if (!title || !post.canonical_url || !post.post_date) continue;
      if (SECTION_SLUG && post.section_slug !== SECTION_SLUG) continue;
      const names = (post.publishedBylines ?? []).flatMap((b) => clean(b.name) ?? []);
      posts.push({
        title,
        url: post.canonical_url,
        coverImageUrl: post.cover_image || null,
        publishedAt: new Date(post.post_date).toISOString(),
        author: names.length ? bylines.format(names) : null,
        subtitle: clean(post.subtitle),
      });
    }
    cursor = body.nextCursor ?? null;
    if (!cursor) break;
  }
  return posts;
}

// The feed is Substack-generated and regular, so a few patterns read the fields we need.
function rssField(item: string, tag: string) {
  const match = new RegExp(
    `<${tag}>(?:<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|([\\s\\S]*?))</${tag}>`,
  ).exec(item);
  if (!match) return null;
  return match[1] ?? decodeEntities(match[2] ?? "");
}

function decodeEntities(text: string) {
  return text
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

async function fromRss(): Promise<SubstackPost[]> {
  const xml = await (await get(`${PUBLICATION}/feed`)).text();
  return xml
    .split("<item>")
    .slice(1)
    .flatMap((item) => {
      const title = clean(rssField(item, "title"));
      const url = clean(rssField(item, "link"));
      const date = new Date(rssField(item, "pubDate") ?? "");
      if (!title || !url || Number.isNaN(date.getTime())) return [];
      const cover = /<enclosure[^>]*\burl="([^"]+)"/.exec(item)?.[1];
      return [
        {
          title,
          url,
          coverImageUrl: cover ? decodeEntities(cover) : null,
          publishedAt: date.toISOString(),
          author: clean(rssField(item, "dc:creator")),
          // <description> is the subtitle, or the opening of the post when there is none, and
          // the feed doesn't say which. Leave it out rather than show the wrong one.
          subtitle: null,
        },
      ];
    });
}

export async function GET() {
  const sources: ["archive" | "rss", () => Promise<SubstackPost[]>][] = [["archive", fromArchive]];
  if (!SECTION_SLUG) sources.push(["rss", fromRss]);
  for (const [source, load] of sources) {
    try {
      const posts = await load();
      if (posts.length) {
        posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
        return Response.json({ source, posts } satisfies InterviewsResponse, {
          headers: { "cache-control": CACHE_OK },
        });
      }
      console.error(`Substack ${source}: no posts`);
    } catch (err) {
      console.error(`Substack ${source} failed:`, err);
    }
  }
  return Response.json({ source: null, posts: [] } satisfies InterviewsResponse, {
    headers: { "cache-control": CACHE_FAILED },
  });
}
