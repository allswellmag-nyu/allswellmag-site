import type { CSSProperties } from "react";

// Spread onto an element to fade it up when it scrolls into view.
// `i` staggers siblings (90ms per step). See [data-reveal] in styles.css.
export function reveal(i = 0) {
  return { "data-reveal": "", style: { "--reveal-i": i } as CSSProperties };
}
