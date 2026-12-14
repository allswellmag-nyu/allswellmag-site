import { cn } from "@/lib/utils";
import {
  QUERIES,
  sanityCoverImg,
  useSanityQuery,
  type PagePhotoSlot,
  type PagePhotos,
} from "@/lib/sanity";

// Photos bundled with the site, shown until the e-board uploads a replacement under
// "Page Photos" in the Studio (or if Sanity can't be reached). `position` keeps the subject in view.
const BUNDLED: Record<PagePhotoSlot, { src: string; alt: string; position: string }> = {
  homeHero: {
    src: "/images/hero-home.jpg",
    alt: "Model holding a Glossier balm to her cheek",
    position: "50% 20%",
  },
  aboutHero: {
    src: "/images/about-hero.jpg",
    alt: "Two women in robes with coffee",
    position: "50% 28%",
  },
  eventsHero: {
    src: "/images/events-hero.jpg",
    alt: "Five All's Well members in white tees and jeans laughing together",
    position: "50% 24%",
  },
  interviewsHero: {
    src: "/photos/interviews-hero.jpg",
    alt: "Woman wrapped in a white robe wearing under-eye patches",
    position: "88% 40%",
  },
  eboardGroup: {
    src: "/images/eboard-group.jpg",
    alt: "Group of e-board members",
    position: "50% 50%",
  },
  getInvolved: {
    src: "/images/get-involved.jpg",
    alt: "Five All's Well members posing with beauty magazines, a laptop and headphones",
    position: "50% 12%",
  },
};

// A page's big photo, filling its frame with object-cover. `className` sizes the frame.
export function PagePhoto({
  slot,
  sizes,
  className,
  lazy = false,
}: {
  slot: PagePhotoSlot;
  sizes: string;
  className: string;
  lazy?: boolean;
}) {
  const { data, loading } = useSanityQuery<PagePhotos | null>(QUERIES.pagePhotos);

  // Hold the frame's space rather than flash the bundled photo before a replacement arrives.
  if (loading) return <div aria-hidden="true" className={cn(className, "bg-muted")} />;

  const photo = data?.[slot];
  const bundled = BUNDLED[slot];
  return (
    <img
      decoding="async"
      loading={lazy ? "lazy" : undefined}
      {...(photo
        ? { ...sanityCoverImg(photo, sizes), alt: photo.alt ?? "" }
        : { src: bundled.src, alt: bundled.alt, style: { objectPosition: bundled.position } })}
      className={cn(className, "object-cover")}
    />
  );
}
