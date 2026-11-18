import { LINKS, external, mailto } from "@/lib/links";
import { useSiteCopy } from "@/lib/sanity";
import { Link, NavLink, useLocation } from "react-router";
import { Instagram, Mail } from "lucide-react";

const nav = [
  { label: "ABOUT", to: "/about" },
  { label: "EVENTS", to: "/events" },
  { label: "INTERVIEWS", to: "/interviews" },
  { label: "E-BOARD", to: "/e-board" },
  { label: "GET INVOLVED", to: "/get-involved" },
] as const;

export function SiteHeader() {
  const copy = useSiteCopy();
  // On the home page the wordmark sits above the headline from lg (src/pages/home.tsx), so the
  // header's copy steps aside there. It keeps its space so the menu stays on the right.
  const onHome = useLocation().pathname === "/";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background shadow-[var(--shadow-soft)]">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-5">
        <Link
          to="/"
          className={`font-display text-4xl italic leading-none tracking-[-0.05em] text-brand transition-opacity duration-300 hover:opacity-75${onHome ? " lg:invisible" : ""}`}
        >
          All&apos;s Well
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `link-underline pb-0.5 text-sm tracking-wide text-foreground${isActive ? " bg-[length:100%_1px]! opacity-60" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="ml-6 flex items-center gap-3">
            <a href={LINKS.instagram} {...external} aria-label="Instagram" className="icon-hover">
              <Instagram className="size-5" strokeWidth={1.5} />
            </a>
            <a href={mailto(copy.contactEmail)} aria-label="Email" className="icon-hover">
              <Mail className="size-5" strokeWidth={1.5} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
