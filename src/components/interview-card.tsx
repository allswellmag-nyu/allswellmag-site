import { LINKS, external } from "@/lib/links";
import { formatInterviewDate, substackImg, type FeedCover, type FeedItem } from "@/lib/interviews";
import { sanityImg } from "@/lib/sanity";
import { cn } from "@/lib/utils";

// The Substack cover shape (1200×630). Covers have the interviewee's name and title baked in,
// so they're always shown whole at this ratio rather than cropped to suit a layout.
export const COVER_FRAME = "aspect-[1200/630]";

// One interview, linking to its post on Substack. The cover carries the name, so the caption
// below it stays small: headline, subtitle, date and author. `featured` puts the caption beside
// a large cover on wide screens, like the top post on a Substack home page.
export function InterviewCard({
  interview: { title, subtitle, author, url, publishedAt, cover },
  sizes,
  featured = false,
}: {
  interview: FeedItem;
  sizes: string;
  featured?: boolean;
}) {
  return (
    <article>
      <a
        href={url ?? LINKS.substack}
        {...external}
        className={cn(
          "group block focus-visible:outline-foreground focus-visible:outline-offset-6",
          featured && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-12",
        )}
      >
        <div className={cn("img-frame", featured && "lg:col-span-7")}>
          {cover ? (
            <CoverImage cover={cover} sizes={sizes} featured={featured} />
          ) : (
            <div
              aria-hidden="true"
              className={`${COVER_FRAME} flex items-center justify-center bg-brand-soft`}
            >
              <span className="font-display text-5xl italic tracking-[-0.05em] text-brand">
                All&rsquo;s Well
              </span>
            </div>
          )}
        </div>
        <div className={cn("mt-5", featured && "lg:col-span-5 lg:mt-0")}>
          <h3
            className={cn(
              "font-bold leading-tight decoration-1 underline-offset-4 group-hover:underline group-focus-visible:underline",
              featured
                ? "text-2xl line-clamp-2 lg:text-4xl lg:line-clamp-3"
                : "text-xl line-clamp-2",
            )}
          >
            {title}
          </h3>
          {subtitle && (
            <p className={cn("mt-2 line-clamp-2 leading-snug", featured && "lg:mt-4 lg:text-lg")}>
              {subtitle}
            </p>
          )}
          {(publishedAt || author) && (
            <p className="mt-2 text-sm text-muted-foreground">
              {publishedAt && (
                <time dateTime={publishedAt}>{formatInterviewDate(publishedAt)}</time>
              )}
              {publishedAt && author && <span aria-hidden="true"> · </span>}
              {author}
            </p>
          )}
          <p
            className={cn("mt-3 text-sm font-bold tracking-wide", featured ? "lg:mt-6" : "sr-only")}
          >
            READ ON SUBSTACK<span className="sr-only"> (opens in a new tab)</span>
          </p>
        </div>
      </a>
    </article>
  );
}

function CoverImage({
  cover,
  sizes,
  featured,
}: {
  cover: FeedCover;
  sizes: string;
  featured: boolean;
}) {
  return (
    <img
      decoding="async"
      loading={featured ? undefined : "lazy"}
      {...("sanity" in cover
        ? sanityImg(cover.sanity, 1200 / 630, sizes)
        : {
            ...substackImg(cover.src, sizes),
            // If Substack's resizing service fails, show the original upload instead.
            onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
              const img = e.currentTarget;
              if (img.src === cover.src) return;
              img.removeAttribute("srcset");
              img.src = cover.src;
            },
          })}
      alt={cover.alt}
      className={`${COVER_FRAME} w-full bg-muted object-cover`}
    />
  );
}
