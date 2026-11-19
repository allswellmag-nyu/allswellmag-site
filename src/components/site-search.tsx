import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { Search, X } from "lucide-react";
import { urlKey, useInterviews, useInterviewText } from "@/lib/interviews";
import { useLeadership } from "@/lib/leadership";
import { external } from "@/lib/links";
import { chromeText, pageText } from "@/lib/page-text";
import { useSiteCopy } from "@/lib/sanity";

type Result = {
  key: string;
  kind: string;
  title: string;
  detail?: string | null;
  // Searched but not shown: every word on a page, interview text, bios.
  extra?: string | null;
  href: string;
};

type Page = Result & { file: string };

// Pages, with words people might search for that aren't in the page name.
const PAGES: Page[] = [
  {
    key: "home",
    file: "home",
    kind: "Page",
    title: "Home",
    detail: "NYU's beauty & wellness organization",
    href: "/",
  },
  {
    key: "about",
    file: "about",
    kind: "Page",
    title: "About",
    detail: "Our story, mission and what we do",
    href: "/about",
  },
  {
    key: "events",
    file: "events",
    kind: "Page",
    title: "Events",
    detail: "Panels, workshops and meetups",
    href: "/events",
  },
  {
    key: "interviews",
    file: "interviews",
    kind: "Page",
    title: "Interviews",
    detail: "Every interview on our Substack",
    href: "/interviews",
  },
  {
    key: "leadership",
    file: "e-board",
    kind: "Page",
    title: "Leadership",
    detail: "Meet the e-board",
    href: "/e-board",
  },
  {
    key: "get-involved",
    file: "get-involved",
    kind: "Page",
    title: "Get Involved",
    detail: "Apply, coffee chat, interest forms, join",
    href: "/get-involved",
  },
];

const norm = (s: string) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Every word typed has to appear somewhere in the result. Matches in the title or the line under
// it rank above matches only in the interview text.
function score(r: Result, words: string[]) {
  const shown = norm(`${r.title} ${r.detail ?? ""} ${r.kind}`);
  const all = `${shown} ${norm(r.extra ?? "")}`;
  if (!words.every((w) => all.includes(w))) return 0;
  return words.every((w) => shown.includes(w)) ? 2 : 1;
}

// For a result found only in its page or interview text: the sentence around the first word.
function snippet(text: string, words: string[]) {
  // Accents are stripped (keeping case) so positions in `n` line up with the shown text.
  const flat = text
    .replace(/\s+/g, " ")
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
  const n = norm(flat);
  const src = n.length === flat.length ? flat : n;
  const at = n.indexOf(words[0]!);
  if (at < 0) return null;
  const start = Math.max(0, at - 40);
  const end = Math.min(src.length, at + 80);
  return `${start > 0 ? "…" : ""}${src.slice(start, end).trim()}${end < src.length ? "…" : ""}`;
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
  const texts = useInterviewText();
  const { data: members } = useLeadership();
  const copy = useSiteCopy() as unknown as Record<string, unknown>;

  const all = useMemo<Result[]>(
    () => [
      ...PAGES.map(({ file, ...page }) => ({
        ...page,
        extra: `${pageText(file, copy)} ${file === "home" ? chromeText(copy) : ""}`,
      })),
      ...(interviews ?? []).map((item) => ({
        key: `i-${item.key}`,
        kind: "Interview",
        title: item.title,
        detail: item.subtitle ?? item.author,
        extra: `${item.author ?? ""} ${item.searchText ?? ""} ${texts.get(urlKey(item.url) ?? "") ?? ""}`,
        href: item.url ?? "/interviews",
      })),
      ...(members ?? []).map((m) => ({
        key: `m-${m._id}`,
        kind: "Leadership",
        title: m.name.trim(),
        detail: m.position.trim(),
        extra: `${m.bio ?? ""} ${m.email ?? ""}`,
        href: "/e-board",
      })),
    ],
    [interviews, texts, members, copy],
  );

  const words = norm(query).split(/\s+/).filter(Boolean);
  const results = words.length
    ? all
        .map((r) => ({ r, s: score(r, words) }))
        .filter(({ s }) => s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, 12)
        .map(({ r, s }) =>
          s === 1 && r.extra ? { ...r, detail: snippet(r.extra, words) ?? r.detail } : r,
        )
    : [];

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
