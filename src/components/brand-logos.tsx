import type { SanityImageObject } from "@sanity/image-url";
import { sanityLogoUrl, useSiteCopy } from "@/lib/sanity";
import { cn } from "@/lib/utils";

// "Tarte Cosmetics", "tarte cosmetics " and "Tarte  Cosmetics" are the same brand.
const nameKey = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

// Placeholder entries like "and more" end a list rather than name a brand.
const isFiller = (name: string) => /^(and|&)\s+(more|others)\.?$/i.test(name.trim());

// Logos shipped with the site (public/logos), keyed by the names in "Our Work". `h` is the
// display height in px inside a tile, tuned per logo so wide and tall wordmarks carry the same
// visual weight. A logo uploaded in the Studio (Site Text → Our Work → Logos) replaces the one here.
const BUNDLED: Record<string, { src: string; h: number }> = {
  "vogue business": { src: "/logos/vogue-business.svg", h: 52 },
  "forbes 30 under 30": { src: "/logos/forbes-30-under-30.png", h: 84 },
  forbes: { src: "/logos/forbes-30-under-30.png", h: 84 },
  time: { src: "/logos/time.svg", h: 38 },
  "the wall street journal": { src: "/logos/wsj.svg", h: 22 },
  cosmopolitan: { src: "/logos/cosmopolitan.svg", h: 32 },
  "l'oréal groupe": { src: "/logos/loreal.svg", h: 30 },
  "l'oréal": { src: "/logos/loreal.svg", h: 30 },
  "tarte cosmetics": { src: "/logos/tarte.png", h: 48 },
  tarte: { src: "/logos/tarte.png", h: 48 },
  "fazit beauty": { src: "/logos/fazit.png", h: 40 },
  fazit: { src: "/logos/fazit.png", h: 40 },
  "e.l.f. beauty": { src: "/logos/elf.png", h: 64 },
  "e.l.f. cosmetics": { src: "/logos/elf.png", h: 64 },
  "elle magazine": { src: "/logos/elle.svg", h: 38 },
  elle: { src: "/logos/elle.svg", h: 38 },
  "m·a·c cosmetics": { src: "/logos/mac.png", h: 22 },
  "mac cosmetics": { src: "/logos/mac.png", h: 22 },
  naturium: { src: "/logos/naturium.png", h: 20 },
  goop: { src: "/logos/goop.svg", h: 40 },
  "tower 28 beauty": { src: "/logos/tower28.png", h: 26 },
  "tower 28": { src: "/logos/tower28.png", h: 26 },
  "tata harper skincare": { src: "/logos/tata-harper.png", h: 22 },
  "tata harper": { src: "/logos/tata-harper.png", h: 22 },
};

// One logo per white tile, tiles in centered rows so a short last row still sits in the middle.
// Two tiles a row on phones, three on tablets, five on wide screens (or three when `compact`).
export function BrandLogos({
  label,
  names,
  compact = false,
  className,
}: {
  label: string;
  names: string[];
  compact?: boolean;
  className?: string;
}) {
  const copy = useSiteCopy();
  const uploaded = new Map(
    copy.brandLogos
      .filter((entry) => entry.name && entry.logo?.asset)
      .map((entry) => [nameKey(entry.name), entry.logo as SanityImageObject & { alt?: string }]),
  );
  const brands = names.filter((name) => name.trim() && !isFiller(name));
  if (!brands.length) return null;

  return (
    <div className={className}>
      <h3 className="text-center text-sm font-bold uppercase tracking-[0.2em] text-foreground">
        {label}
      </h3>
      <ul className="mt-6 flex flex-wrap justify-center gap-4">
        {brands.map((name) => {
          const key = nameKey(name);
          const logo = uploaded.get(key);
          const bundled = BUNDLED[key];
          const img = "max-w-full object-contain";
          return (
            <li
              key={name}
              className={cn(
                "flex h-28 basis-[calc(50%-0.5rem)] items-center justify-center rounded-2xl bg-white px-4 shadow-[var(--shadow-soft)] sm:basis-[calc(33.333%-0.667rem)] sm:px-6",
                !compact && "lg:basis-[calc(20%-0.8rem)]",
              )}
            >
              {logo ? (
                <img
                  src={sanityLogoUrl(logo, 96)}
                  alt={logo.alt || name}
                  loading="lazy"
                  decoding="async"
                  className={cn("h-11", img)}
                />
              ) : bundled ? (
                <img
                  src={bundled.src}
                  alt={name}
                  loading="lazy"
                  decoding="async"
                  style={{ height: bundled.h }}
                  className={img}
                />
              ) : (
                <span className="text-center text-lg font-bold uppercase leading-tight tracking-wide">
                  {name}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// Both lists from "Our Work". The labels make clear these are honors and employers of the people
// All's Well interviewed, not of All's Well itself.
export function BrandLogoWall({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const copy = useSiteCopy();
  return (
    <div className={cn("space-y-12", className)}>
      <BrandLogos
        label="Our interviewees have been recognized by"
        names={copy.workRecognizedBy}
        compact={compact}
      />
      <BrandLogos
        label="Our interviewees have hailed from brands including"
        names={copy.workBrands}
        compact={compact}
      />
    </div>
  );
}
