import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// A multi-line text field as paragraphs: a blank line starts a new one.
export function splitParagraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((para) => para.trim())
    .filter(Boolean);
}
