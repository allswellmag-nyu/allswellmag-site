// GET /api/interviews: the newest posts on the All's Well Substack, normalized for the
// interview cards. The site merges them with the interviews in Sanity (src/lib/interviews.ts).
//
// Sources, in order: Substack's archive API (unofficial, but it has every byline and the
// subtitle), then the RSS feed (official, but only the first byline and no subtitle). If both
// fail, the response is an empty list and the site shows the Sanity interviews alone.
// Vercel's CDN caches the response, so Substack sees a request every few minutes at most, and a
// new post shows on the site within about five minutes of publishing.
//
// GET /api/interviews?text=1 adds each post's full text, for site search. It's a separate request
// (made when someone opens search) so pages that only show cards don't download every article.

const PUBLICATION = "https://allswellmag.substack.com";

// Set to a Substack section's slug (e.g. "interviews") to list only posts in that section.
// RSS has no section info, so while this is set the RSS fallback is skipped.
const SECTION_SLUG: string | null = null;

const MAX_PAGES = 10; // The archive API returns 12 posts a page.
const TIMEOUT_MS = 5000;
const USER_AGENT = "AllsWellSite/1.0 (+https://www.allswellmag.com)";

const CACHE_OK = "public, max-age=0, s-maxage=300, stale-while-revalidate=86400";
const CACHE_TEXT = "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
const TEXT_CONCURRENCY = 6; // Post-text requests to Substack at a time.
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
  // The whole post as plain text, for site search. Only with ?text=1; null otherwise, or when
  // Substack didn't return it.
  text: string | null;
};

export type InterviewsResponse = {
  source: "archive" | "rss" | null;
  posts: SubstackPost[];
};

type ArchivePost = {
  title?: string;
  subtitle?: string | null;
  canonical_url?: string;
  slug?: string;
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

type ArchiveResult = SubstackPost & { slug?: string };

async function fromArchive(): Promise<ArchiveResult[]> {
  const posts: ArchiveResult[] = [];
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
        text: null,
        ...(post.slug ? { slug: post.slug } : {}),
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

// Generous: a long interview is around 40,000 characters.
const TEXT_LIMIT = 100_000;

const htmlText = (html: string | null | undefined) =>
  html
    ? (clean(decodeEntities(html.replace(/<[^>]+>/g, " ")))?.slice(0, TEXT_LIMIT) ?? null)
    : null;

// A post's body from its feed item, as plain text.
const bodyText = (item: string) => htmlText(rssField(item, "content:encoded"));

// One post's body from the posts API, for posts too old to be in the feed.
async function postText(slug: string) {
  const body = (await (
    await get(`${PUBLICATION}/api/v1/posts/${encodeURIComponent(slug)}`)
  ).json()) as {
    body_html?: string | null;
  };
  return htmlText(body.body_html);
}

// Runs `work` over `items`, a few at a time.
async function mapLimited<T, R>(items: T[], limit: number, work: (item: T) => Promise<R>) {
  const out: R[] = new Array<R>(items.length);
  let next = 0;
  const lanes = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await work(items[i]!);
    }
  });
  await Promise.all(lanes);
  return out;
}

const linkKey = (url: string) =>
  url
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/[?#].*$/, "")
    .replace(/\/$/, "")
    .toLowerCase();

// The archive API has no post text: take it from the feed, then fetch the rest one post at a time
// (best effort: search still works on titles and bylines without it).
async function withText(posts: ArchiveResult[]): Promise<SubstackPost[]> {
  let texts = new Map<string, string>();
  try {
    texts = new Map(
      (await fromRss()).flatMap((post) => (post.text ? [[linkKey(post.url), post.text]] : [])),
    );
  } catch (err) {
    console.error("Substack feed text failed:", err);
  }
  return mapLimited(posts, TEXT_CONCURRENCY, async ({ slug, ...post }) => {
    let text = texts.get(linkKey(post.url)) ?? null;
    if (!text && slug) text = await postText(slug).catch(() => null);
    return { ...post, text };
  });
}

const withoutText = (posts: ArchiveResult[]): SubstackPost[] =>
  posts.map(({ slug: _slug, ...post }) => post);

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
          text: bodyText(item),
        },
      ];
    });
}

export async function GET(request: Request) {
  const full = new URL(request.url).searchParams.has("text");
  const sources: ["archive" | "rss", () => Promise<SubstackPost[]>][] = [
    ["archive", async () => (full ? withText : withoutText)(await fromArchive())],
  ];
  if (!SECTION_SLUG) {
    sources.push([
      "rss",
      async () => (await fromRss()).map((post) => (full ? post : { ...post, text: null })),
    ]);
  }
  for (const [source, load] of sources) {
    try {
      const posts = await load();
      if (posts.length) {
        posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
        return Response.json({ source, posts } satisfies InterviewsResponse, {
          headers: { "cache-control": full ? CACHE_TEXT : CACHE_OK },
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
