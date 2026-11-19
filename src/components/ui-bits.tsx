import type { ReactNode } from "react";
import { Link } from "react-router";
import { external } from "@/lib/links";

// Internal paths ("/about") use client-side routing; anything else is a normal link.
// mailto: stays in the same tab, other external URLs open in a new one.
function ButtonLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} {...(href.startsWith("mailto:") ? {} : external)}>
      {children}
    </a>
  );
}

export function PillButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <ButtonLink
      href={href}
      className={`inline-block whitespace-nowrap rounded-full border-2 border-brand bg-background px-6 py-2.5 btn-animated text-base font-bold tracking-tight text-foreground sm:px-8 sm:py-3 sm:text-xl ${className}`}
    >
      {children}
    </ButtonLink>
  );
}

export function OutlineButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <ButtonLink
      href={href}
      className="inline-block shrink-0 whitespace-nowrap rounded-full border-2 border-foreground bg-background px-8 py-3 btn-animated text-lg font-bold tracking-tight text-foreground [--btn-fill:var(--foreground)] hover:text-background sm:px-10 sm:py-4 sm:text-2xl"
    >
      {children}
    </ButtonLink>
  );
}
