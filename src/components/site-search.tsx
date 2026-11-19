import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { Search, X } from "lucide-react";
import { useInterviews } from "@/lib/interviews";
import { QUERIES, useSanityQuery, type EBoardMember } from "@/lib/sanity";
import { external } from "@/lib/links";

type Result = { key: string; kind: string; title: string; detail?: string | null; href: string };

// Pages, with words people might search for that aren't in the page name.
const PAGES: Result[] = [
  {
    key: "home",
    kind: "Page",
    title: "Home",
    detail: "NYU's beauty & wellness organization",
    href: "/",
  },
  {
    key: "about",
    kind: "Page",
    title: "About",
    detail: "Our story, mission and what we do",
    href: "/about",
  },
  {
    key: "events",
    kind: "Page",
    title: "Events",
    detail: "Panels, workshops and meetups",
    href: "/events",
  },
  {
    key: "interviews",
    kind: "Page",
    title: "Interviews",
    detail: "Every interview on our Substack",
    href: "/interviews",
  },
  {
    key: "leadership",
    kind: "Page",
    title: "Leadership",
    detail: "Meet the e-board",
    href: "/e-board",
  },
  {
    key: "get-involved",
    kind: "Page",
    title: "Get Involved",
    detail: "Apply, coffee chat, interest forms, join",
    href: "/get-involved",
  },
];

const norm = (s: string) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Every word typed has to appear somewhere in the result's title or detail.
function matches(r: Result, words: string[]) {
  const hay = norm(`${r.title} ${r.detail ?? ""} ${r.kind}`);
  return words.every((w) => hay.includes(w));
}

// The magnifying glass in the header: searches pages, interviews and the leadership team.
export function SiteSearch({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);

  // "/" or Cmd/Ctrl+K opens search from anywhere, as on most sites.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest(
        "input, textarea, [contenteditable]",
      );
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search"
        className={`icon-hover ${className}`}
      >
        <Search className="size-5" strokeWidth={1.5} />
      </button>
      {open && <SearchDialog onClose={() => setOpen(false)} />}
    </>
  );
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const { data: interviews } = useInterviews();
  const { data: members } = useSanityQuery<EBoardMember[]>(QUERIES.eboard);

  const all = useMemo<Result[]>(
    () => [
      ...PAGES,
      ...(interviews ?? []).map((item) => ({
        key: `i-${item.key}`,
        kind: "Interview",
        title: item.title,
        detail: item.subtitle,
        href: item.url ?? "/interviews",
      })),
      ...(members ?? []).map((m) => ({
        key: `m-${m._id}`,
        kind: "Leadership",
        title: m.name.trim(),
        detail: m.position.trim(),
        href: "/e-board",
      })),
    ],
    [interviews, members],
  );

  const words = norm(query).split(/\s+/).filter(Boolean);
  const results = words.length ? all.filter((r) => matches(r, words)).slice(0, 12) : [];

  useEffect(() => {
    input.current?.focus();
    const scroll = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = scroll;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search the site"
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-4 pt-[12vh]"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setActive((a) => Math.min(a + 1, results.length - 1));
        }
        if (e.key === "ArrowUp") {
          e.preventDefault();
          setActive((a) => Math.max(a - 1, 0));
        }
        if (e.key === "Enter" && results[active]) {
          e.preventDefault();
          const el = document.getElementById(`search-result-${active}`);
          el?.click();
        }
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-background shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border px-5">
          <Search className="size-5 shrink-0 text-muted-foreground" strokeWidth={1.5} />
          <input
            ref={input}
            type="text"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Search interviews, people and pages"
            aria-label="Search"
            className="h-16 w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="p-1">
            <X className="size-5" strokeWidth={1.5} />
          </button>
        </div>
        {words.length > 0 && (
          <ul className="max-h-[60vh] overflow-y-auto py-2" role="listbox">
            {results.length === 0 ? (
              <li className="px-5 py-6 text-center text-muted-foreground">
                No results for &ldquo;{query.trim()}&rdquo;
              </li>
            ) : (
              results.map((r, i) => {
                const body = (
                  <>
                    <span className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
                      {r.kind}
                    </span>
                    <span className="mt-0.5 block text-base font-semibold leading-snug">
                      {r.title}
                    </span>
                    {r.detail && (
                      <span className="block truncate text-sm text-muted-foreground">
                        {r.detail}
                      </span>
                    )}
                  </>
                );
                const cls = `block px-5 py-3 ${i === active ? "bg-section" : ""}`;
                return (
                  <li key={r.key} role="option" aria-selected={i === active}>
                    {r.href.startsWith("/") ? (
                      <Link
                        id={`search-result-${i}`}
                        to={r.href}
                        onClick={onClose}
                        onMouseEnter={() => setActive(i)}
                        className={cls}
                      >
                        {body}
                      </Link>
                    ) : (
                      <a
                        id={`search-result-${i}`}
                        href={r.href}
                        {...external}
                        onClick={onClose}
                        onMouseEnter={() => setActive(i)}
                        className={cls}
                      >
                        {body}
                      </a>
                    )}
                  </li>
                );
              })
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
