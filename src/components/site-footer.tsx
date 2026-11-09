import { LINKS, external, mailto } from "@/lib/links";
import { useSiteCopy } from "@/lib/sanity";
import { Link } from "react-router";
import { Instagram, Mail } from "lucide-react";

export function SiteFooter() {
  const copy = useSiteCopy();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 px-8 py-12">
        <Link
          to="/"
          className="font-display text-4xl italic leading-none tracking-[-0.05em] text-brand transition-opacity duration-300 hover:opacity-75"
        >
          All&apos;s Well
        </Link>
        <div className="flex items-center gap-4">
          <a href={LINKS.instagram} {...external} aria-label="Instagram" className="icon-hover">
            <Instagram className="size-5" strokeWidth={1.5} />
          </a>
          <a href={mailto(copy.contactEmail)} aria-label="Email" className="icon-hover">
            <Mail className="size-5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}
