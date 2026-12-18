import type { MetadataRoute } from "next";
import { allNavItems, legalNavItems } from "@/config/site";
import { languagePages } from "@/content/languages";
import { absoluteUrl } from "@/lib/metadata";

// Generated once at build time: required by the static export (output: "export").
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Array.from(
    new Set([
      "/",
      ...allNavItems.map((item) => item.href),
      ...legalNavItems.map((item) => item.href),
      "/rocket-languages-review",
    ]),
  );

  // Language pages carry the date their facts were last verified.
  const languageDates = new Map(languagePages.map((page) => [page.path, page.verifiedAt]));

  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(languageDates.get(route) || "2026-07-30"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : languageDates.has(route) ? 0.9 : 0.7,
  }));
}
