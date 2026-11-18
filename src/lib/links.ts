// The contact email and the form links live in the "Site Text" document (src/lib/default-copy.ts).
export const LINKS = {
  instagram: "https://www.instagram.com/allswellmag/",
  substack: "https://substack.com/@allswellmag",
  newsletter: "https://allswellmag.substack.com/subscribe",
} as const;

// Props for an <a> that opens an external site in a new tab.
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function mailto(email: string) {
  return `mailto:${email.trim()}`;
}
