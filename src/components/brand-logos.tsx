import type { SanityImageObject } from "@sanity/image-url";
import { sanityLogoUrl, useSiteCopy } from "@/lib/sanity";
import { cn } from "@/lib/utils";

// "Tarte Cosmetics", "tarte cosmetics " and "Tarte  Cosmetics" are the same brand.
const nameKey = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

// Placeholder entries like "and more" end a list rather than name a brand.
const isFiller = (name: string) => /^(and|&)\s+(more|others)\.?$/i.test(name.trim());

// The publications and brands from "Our Work" in the Site Text document, as a row of logos.
// Logos are uploaded under Site Text → Our Work → Logos; a name without one shows as a text
// wordmark so the row is never missing a brand.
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
  const logos = new Map(
    copy.brandLogos
      .filter((entry) => entry.name && entry.logo?.asset)
      .map((entry) => [nameKey(entry.name), entry.logo as SanityImageObject & { alt?: string }]),
  );
  const brands = names.filter((name) => name.trim() && !isFiller(name));
  if (!brands.length) return null;

  return (
    <div className={className}>
      <h3 className="text-sm font-bold uppercase tracking-wide">{label}</h3>
      <ul className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-6">
        {brands.map((name) => {
          const logo = logos.get(nameKey(name));
          return (
            <li key={name} className="flex h-10 items-center">
              {logo ? (
                <img
                  src={sanityLogoUrl(logo, 40)}
                  alt={logo.alt || name}
                  loading="lazy"
                  decoding="async"
                  className="h-full max-w-[9rem] object-contain opacity-80 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0"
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
    <div className={cn("space-y-10", className)}>
      <BrandLogos label="Recognized by" names={copy.workRecognizedBy} />
      <BrandLogos label="Across brands including" names={copy.workBrands} />
    </div>
  );
}
