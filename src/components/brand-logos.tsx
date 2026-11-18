import type { SanityImageObject } from "@sanity/image-url";
import { sanityLogoUrl, useSiteCopy } from "@/lib/sanity";
import { cn } from "@/lib/utils";

// "Tarte Cosmetics", "tarte cosmetics " and "Tarte  Cosmetics" are the same brand.
const nameKey = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

// Placeholder entries like "and more" end a list rather than name a brand.
const isFiller = (name: string) => /^(and|&)\s+(more|others)\.?$/i.test(name.trim());

// Logos shipped with the site (public/logos), keyed by the names in "Our Work". `h` is the
// display height in px, tuned per logo so wide and tall wordmarks look the same weight.
// A logo uploaded in the Studio (Site Text → Our Work → Logos) replaces the one here.
const BUNDLED: Record<string, { src: string; h: number }> = {
  "vogue business": { src: "/logos/vogue-business.svg", h: 38 },
  "forbes 30 under 30": { src: "/logos/forbes.svg", h: 30 },
  forbes: { src: "/logos/forbes.svg", h: 30 },
  time: { src: "/logos/time.svg", h: 32 },
  "the wall street journal": { src: "/logos/wsj.svg", h: 17 },
  cosmopolitan: { src: "/logos/cosmopolitan.svg", h: 24 },
  "l'oréal groupe": { src: "/logos/loreal.svg", h: 24 },
  "l'oréal": { src: "/logos/loreal.svg", h: 24 },
  "tarte cosmetics": { src: "/logos/tarte.png", h: 38 },
  tarte: { src: "/logos/tarte.png", h: 38 },
  "fazit beauty": { src: "/logos/fazit.png", h: 30 },
  fazit: { src: "/logos/fazit.png", h: 30 },
  "e.l.f. beauty": { src: "/logos/elf.png", h: 40 },
  "e.l.f. cosmetics": { src: "/logos/elf.png", h: 40 },
  "elle magazine": { src: "/logos/elle.svg", h: 30 },
  elle: { src: "/logos/elle.svg", h: 30 },
};

// The publications and brands from "Our Work" in the Site Text document, as a row of logos.
// A name with no logo anywhere shows as a text wordmark so the row never drops a brand.
export function BrandLogos({
  label,
  names,
  className,
}: {
  label: string;
  names: string[];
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
      <h3 className="text-sm font-bold uppercase tracking-wide">{label}</h3>
      <ul className="mt-6 flex flex-wrap items-center gap-x-12 gap-y-8">
        {brands.map((name) => {
          const key = nameKey(name);
          const logo = uploaded.get(key);
          const bundled = BUNDLED[key];
          // Logos show in their own colors.
          const img = "max-w-[15rem] object-contain";
          return (
            <li key={name} className="flex h-11 items-center">
              {logo ? (
                <img
                  src={sanityLogoUrl(logo, 40)}
                  alt={logo.alt || name}
                  loading="lazy"
                  decoding="async"
                  className={cn("h-9", img)}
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
                <span className="whitespace-nowrap font-display text-2xl italic leading-none tracking-tight">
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

// Both lists from "Our Work": who recognized the interviewees, and the brands they work with.
export function BrandLogoWall({ className }: { className?: string }) {
  const copy = useSiteCopy();
  return (
    <div className={cn("space-y-12", className)}>
      <BrandLogos label="Recognized by" names={copy.workRecognizedBy} />
      <BrandLogos label="Across brands including" names={copy.workBrands} />
    </div>
  );
}
