// The words on each page, for site search. Read from the page's own source (and the components it
// imports) at build time, so new or changed text is searchable without updating a list by hand.
// Text that comes from the Studio is looked up through the `copy.<key>` references in the source.

const PAGES = import.meta.glob<string>("/src/pages/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});
const COMPONENTS = import.meta.glob<string>("/src/components/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});

const ENTITIES: Record<string, string> = {
  "&apos;": "'",
  "&quot;": '"',
  "&amp;": "&",
  "&nbsp;": " ",
  "&rsquo;": "'",
  "&lsquo;": "'",
  "&ldquo;": '"',
  "&rdquo;": '"',
  "&mdash;": "—",
  "&ndash;": "–",
};
const decode = (s: string) => s.replace(/&[a-z]+;/g, (e) => ENTITIES[e] ?? " ");

// Tailwind class lists and other code-looking strings: lowercase words joined by - : / [ ].
const CODE_LIKE = /^[a-z0-9 :\-[\]/.%()#,_&>*=!@]+$/;

function strings(value: unknown, out: string[]) {
  if (typeof value === "string") {
    if (!/^(https?:|mailto:)/.test(value)) out.push(value);
  } else if (Array.isArray(value)) {
    for (const v of value) strings(v, out);
  } else if (value && typeof value === "object") {
    for (const v of Object.values(value)) strings(v, out);
  }
}

function textOf(src: string, copy: Record<string, unknown>) {
  const code = src
    .replace(/^import .*$/gm, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/className=(?:"[^"]*"|\{`[^`]*`\}|\{[^}]*\})/g, "");
  const out: string[] = [];
  // Text between JSX tags.
  for (const m of code.matchAll(/>([^<>{}]+)</g)) {
    const t = m[1]!.trim();
    if (/[A-Za-z]/.test(t) && !/[(){};=]|&&|\|\|/.test(t)) out.push(t);
  }
  // Quoted strings that read as words: alt text, labels, lists of names and titles.
  for (const m of code.matchAll(/"([^"\n]+)"|`([^`\n$]+)`/g)) {
    const t = (m[1] ?? m[2])!.trim();
    if (!/[A-Za-z]/.test(t) || t.startsWith("/") || t.startsWith("@") || t.startsWith("http")) {
      continue;
    }
    if (CODE_LIKE.test(t) && (t.includes("-") || !t.includes(" "))) continue;
    out.push(t);
  }
  // Studio text: copy.homeIntroLead and so on.
  for (const m of code.matchAll(/copy\.(\w+)/g)) strings(copy[m[1]!], out);
  return decode(out.join(" "));
}

const raw = (dir: Record<string, string>, name: string) =>
  dir[`/src/${dir === PAGES ? "pages" : "components"}/${name}.tsx`] ?? "";

// Shared building blocks with no words of their own on the page. page-photo holds every page's
// photo descriptions, which would make each page match the others' photos.
const SKIP = new Set([
  "site-search",
  "page-photo",
  "page-meta",
  "content-state",
  "ui-bits",
  "wordmark",
]);

// The components a source file imports from @/components, followed one level down.
function withComponents(src: string, seen = new Set<string>()): string[] {
  const out = [src];
  for (const m of src.matchAll(/from "@\/components\/([\w-]+)"/g)) {
    const name = m[1]!;
    if (seen.has(name) || SKIP.has(name)) continue;
    seen.add(name);
    out.push(...withComponents(raw(COMPONENTS, name), seen));
  }
  return out;
}

/** All the words on a page, given its file name in src/pages (e.g. "about"). */
export function pageText(page: string, copy: Record<string, unknown>) {
  return withComponents(raw(PAGES, page))
    .map((src) => textOf(src, copy))
    .join(" ");
}

/** The words in the header and footer, which appear on every page. */
export function chromeText(copy: Record<string, unknown>) {
  return ["site-header", "site-footer"].map((n) => textOf(raw(COMPONENTS, n), copy)).join(" ");
}
