import { useEffect, useState } from "react";
import { LINKS, external, mailto } from "@/lib/links";
import { useSiteCopy } from "@/lib/sanity";
import { Link, NavLink, useLocation } from "react-router";
import { Instagram, Mail, Menu, X } from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { SiteSearch } from "@/components/site-search";

const nav = [
  { label: "ABOUT", to: "/about" },
  { label: "EVENTS", to: "/events" },
  { label: "INTERVIEWS", to: "/interviews" },
  { label: "LEADERSHIP", to: "/e-board" },
  { label: "GET INVOLVED", to: "/get-involved" },
] as const;

export function SiteHeader() {
  const copy = useSiteCopy();
  const { pathname } = useLocation();
  // On the home page the wordmark sits above the headline from lg (src/pages/home.tsx), so the
  // header's copy steps aside there. It keeps its space so the menu stays on the right.
  const onHome = pathname === "/";
  // Below md the links fold into a menu button.
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background shadow-[var(--shadow-soft)]">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-8 sm:py-5">
        <Link
          to="/"
          className={`text-3xl leading-none transition-opacity duration-300 hover:opacity-75 sm:text-4xl${onHome ? " lg:invisible" : ""}`}
        >
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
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
            <SiteSearch />
            <a href={LINKS.instagram} {...external} aria-label="Instagram" className="icon-hover">
              <Instagram className="size-5" strokeWidth={1.5} />
            </a>
            <a href={mailto(copy.contactEmail)} aria-label="Email" className="icon-hover">
              <Mail className="size-5" strokeWidth={1.5} />
            </a>
          </div>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <SiteSearch />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 p-2"
          >
            {open ? (
              <X className="size-6" strokeWidth={1.5} />
            ) : (
              <Menu className="size-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t border-border bg-background px-6 pb-8 pt-2 md:hidden"
        >
          <ul>
            {nav.map((item) => (
              <li key={item.to} className="border-b border-border">
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `block py-4 text-lg font-bold tracking-wide${isActive ? " text-brand" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center gap-5">
            <a href={LINKS.instagram} {...external} aria-label="Instagram" className="icon-hover">
              <Instagram className="size-6" strokeWidth={1.5} />
            </a>
            <a href={mailto(copy.contactEmail)} aria-label="Email" className="icon-hover">
              <Mail className="size-6" strokeWidth={1.5} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
