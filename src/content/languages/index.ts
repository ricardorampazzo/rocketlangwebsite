import { frenchPage } from "@/content/languages/french";
import { spanishPage } from "@/content/languages/spanish";
import type { LanguagePageContent } from "@/types/content";

/**
 * Every language landing page on the site. The route, the menu, the sitemap and the page
 * metadata are all generated from this list.
 *
 * To add German: create `german.ts` (copy `spanish.ts` and replace the facts with the ones
 * verified for Rocket German), import it here and add it to the array.
 */
export const languagePages: LanguagePageContent[] = [spanishPage, frenchPage];

/** Finds a page by its URL segment, e.g. "learn-spanish". */
export function getLanguagePage(segment: string) {
  return languagePages.find((page) => page.path === `/${segment}`);
}
