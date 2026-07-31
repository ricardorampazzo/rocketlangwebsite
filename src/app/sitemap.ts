import type { MetadataRoute } from "next";
import { legalNavItems, navItems } from "@/config/site";
import { absoluteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Array.from(
    new Set([
      "/",
      ...navItems.map((item) => item.href),
      ...legalNavItems.map((item) => item.href),
      "/rocket-languages-review",
    ]),
  );

  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date("2026-07-30"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
