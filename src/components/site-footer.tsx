import { LINKS, external, mailto } from "@/lib/links";
import { useSiteCopy } from "@/lib/sanity";
import { Link } from "react-router";
import { Instagram, Mail } from "lucide-react";
import { Wordmark } from "@/components/wordmark";

const explore = [
  { label: "About", to: "/about" },
  { label: "Events", to: "/events" },
  { label: "Interviews", to: "/interviews" },
  { label: "Leadership", to: "/e-board" },
  { label: "Get Involved", to: "/get-involved" },
] as const;

const heading = "text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground";
const link = "link-underline text-base";

export function SiteFooter() {
  const copy = useSiteCopy();
  const email = copy.contactEmail.trim();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-8 pb-10 pt-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Link
            to="/"
            className="inline-block text-5xl leading-none transition-opacity duration-300 hover:opacity-75"
          >
            <Wordmark />
          </Link>
          <p className="mt-4 max-w-xs text-base leading-snug">{copy.homeSubheading}</p>
          <div className="mt-6 flex items-center gap-4">
            <a href={LINKS.instagram} {...external} aria-label="Instagram" className="icon-hover">
              <Instagram className="size-5" strokeWidth={1.5} />
            </a>
            <a href={mailto(email)} aria-label="Email" className="icon-hover">
              <Mail className="size-5" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className={heading}>Explore</h2>
          <ul className="mt-4 space-y-2">
            {explore.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Connect</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={LINKS.newsletter} {...external} className={link}>
                Newsletter
              </a>
            </li>
            <li>
              <a href={LINKS.substack} {...external} className={link}>
                Substack
              </a>
            </li>
            <li>
              <a href={LINKS.instagram} {...external} className={link}>
                Instagram
              </a>
            </li>
            <li>
              <a href={mailto(email)} className={`${link} break-all`}>
                {email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1400px] px-8 pb-10">
        <p className="border-t border-border pt-6 text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} All&apos;s Well. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
