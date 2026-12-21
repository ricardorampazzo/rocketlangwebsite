/**
 * URL prefix of the ad-only presell pages (/try-spanish, /try-french, ...). The header
 * hides the site menu on these pages so visitors stay on the page; the footer stays complete.
 */
export const PRESELL_PATH_PREFIX = "/try-";

export function isPresellPath(pathname: string | null) {
  return Boolean(pathname?.startsWith(PRESELL_PATH_PREFIX));
}
