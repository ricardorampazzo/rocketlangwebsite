import { frenchPresell } from "@/content/presell/french";
import { spanishPresell } from "@/content/presell/spanish";
import type { PresellPageContent } from "@/types/content";

/**
 * Ad-only presells. Deliberately absent from the menu and the sitemap, and marked noindex.
 * To add German: create `german.ts` (copy `spanish.ts`) and add it here.
 */
export const presellPages: PresellPageContent[] = [spanishPresell, frenchPresell];

/** Finds a presell by its URL segment, e.g. "try-spanish". */
export function getPresellPage(segment: string) {
  return presellPages.find((page) => page.path === `/${segment}`);
}
