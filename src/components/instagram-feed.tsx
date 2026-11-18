import { useEffect, useState } from "react";
import { Instagram, Play, Images } from "lucide-react";
import { LINKS, external } from "@/lib/links";
import { useSiteCopy } from "@/lib/sanity";
import { PillButton } from "@/components/ui-bits";
import { reveal } from "@/lib/reveal";

// The newest @allswellmag posts, from a Behold.so JSON feed (https://behold.so/docs/json-feeds).
// Behold holds the Instagram login and refreshes the feed whenever the account posts, so the
// site never needs a token or a redeploy. The feed ID is set in the Studio (Site Text → Home →
// Instagram feed ID), or in VITE_BEHOLD_FEED_ID for local testing.

type Size = { mediaUrl: string; width: number; height: number };

type BeholdPost = {
  id: string;
  permalink: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  mediaUrl?: string;
  thumbnailUrl?: string;
  caption?: string;
  prunedCaption?: string;
  sizes?: { small?: Size; medium?: Size; large?: Size; full?: Size };
};

// v2 feeds are { username, posts: [...] }; older v1 feeds are a bare array of posts.
type BeholdFeed = { posts?: BeholdPost[] } | BeholdPost[];

const POST_COUNT = 6;

// One request per page session, shared by every mount.
const requests = new Map<string, Promise<BeholdPost[] | null>>();

function loadFeed(feedId: string) {
  let request = requests.get(feedId);
  if (!request) {
    request = fetch(`https://feeds.behold.so/${encodeURIComponent(feedId)}`, {
      signal: AbortSignal.timeout(6000),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Behold feed answered ${res.status}`);
        return res.json() as Promise<BeholdFeed>;
      })
      .then((feed) => (Array.isArray(feed) ? feed : (feed.posts ?? [])))
      .catch((err) => {
        console.warn("Instagram feed unavailable; showing the Follow link only.", err);
        return null;
      });
    requests.set(feedId, request);
  }
  return request;
}

function imageFor(post: BeholdPost) {
  const sized = post.sizes?.medium ?? post.sizes?.small ?? post.sizes?.large;
  if (sized) return sized.mediaUrl;
  return post.mediaType === "VIDEO" ? post.thumbnailUrl : post.mediaUrl;
}

export function InstagramFeed() {
  const copy = useSiteCopy();
  const feedId = (copy.instagramFeedId || import.meta.env.VITE_BEHOLD_FEED_ID || "").trim();
  // undefined: loading; null: no feed to show.
  const [posts, setPosts] = useState<BeholdPost[] | null | undefined>(feedId ? undefined : null);

  useEffect(() => {
    if (!feedId) {
      setPosts(null);
      return;
    }
    let cancelled = false;
    void loadFeed(feedId).then((result) => {
      if (!cancelled) setPosts(result?.length ? result.slice(0, POST_COUNT) : null);
    });
    return () => {
      cancelled = true;
    };
  }, [feedId]);

  return (
    <section className="mx-auto max-w-[1400px] px-8 py-20">
      <div {...reveal()} className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="heading-lg uppercase">On Instagram</h2>
          <a
            href={LINKS.instagram}
            {...external}
            className="link-underline mt-3 inline-flex items-center gap-2 text-lg"
          >
            <Instagram className="size-5" strokeWidth={1.5} aria-hidden="true" />
            @allswellmag
          </a>
        </div>
        <PillButton href={LINKS.instagram}>FOLLOW US</PillButton>
      </div>

      {posts !== null && (
        <ul className="mt-10 grid grid-cols-2 items-start gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {posts === undefined
            ? Array.from({ length: POST_COUNT }, (_, i) => (
                <li key={i} aria-hidden="true" className="aspect-[4/5] animate-pulse bg-muted" />
              ))
            : posts.map((post, i) => {
                const src = imageFor(post);
                const caption = (post.prunedCaption ?? post.caption ?? "").trim();
                // Show each post whole, at its own shape (usually 4:5 portrait), not cropped.
                const size = post.sizes?.medium ?? post.sizes?.small;
                const aspectRatio = size ? `${size.width} / ${size.height}` : "4 / 5";
                return (
                  <li key={post.id} {...reveal(i % 6)}>
                    <a
                      href={post.permalink}
                      {...external}
                      className="img-frame group relative block bg-brand-soft"
                      style={{ aspectRatio }}
                    >
                      {src && (
                        <img
                          src={src}
                          alt={caption ? caption.slice(0, 140) : "Instagram post by @allswellmag"}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-contain"
                        />
                      )}
                      {post.mediaType !== "IMAGE" && (
                        <span className="absolute right-2 top-2 text-white drop-shadow">
                          {post.mediaType === "VIDEO" ? (
                            <Play className="size-5 fill-white" aria-label="Video" />
                          ) : (
                            <Images className="size-5" aria-label="Several photos" />
                          )}
                        </span>
                      )}
                      <span className="sr-only"> (opens Instagram in a new tab)</span>
                    </a>
                  </li>
                );
              })}
        </ul>
      )}
    </section>
  );
}
