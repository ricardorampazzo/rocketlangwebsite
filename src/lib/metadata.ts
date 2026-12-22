import type { Metadata } from "next";
import { routeMetadata, siteConfig } from "@/config/site";

export function absoluteUrl(path = "") {
  if (!path) {
    return siteConfig.url;
  }

  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function metadataFor(path: keyof typeof routeMetadata): Metadata {
  const meta = routeMetadata[path];
  const title = meta.title;
  const url = absoluteUrl(path);

  return {
    title,
    description: meta.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description: meta.description,
      url,
      siteName: siteConfig.name,
      images: [{ url: absoluteUrl(siteConfig.shareImage), width: siteConfig.shareImageWidth, height: siteConfig.shareImageHeight }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: meta.description,
      images: [absoluteUrl(siteConfig.shareImage)],
    },
  };
}

export function jsonLd(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}
