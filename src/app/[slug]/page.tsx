import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguageLandingPage } from "@/components/LanguageLandingPage";
import { PresellPage } from "@/components/PresellPage";
import { getLanguagePage, languagePages } from "@/content/languages";
import { getPresellPage, presellPages } from "@/content/presell";
import { absoluteUrl, metadataFor } from "@/lib/metadata";
import { siteConfig } from "@/config/site";

// One statically generated page per entry in src/content/languages (/learn-spanish, ...) and
// src/content/presell (/try-spanish, ...). Any other single-segment URL is a 404.
export const dynamicParams = false;

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...languagePages, ...presellPages].map((page) => ({ slug: page.path.slice(1) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const presell = getPresellPage(slug);
  if (presell) {
    const url = absoluteUrl(presell.path);
    const image = {
      url: absoluteUrl(presell.ogImage.src),
      width: presell.ogImage.width,
      height: presell.ogImage.height,
      alt: presell.ogImage.alt,
    };
    return {
      title: presell.meta.title,
      description: presell.meta.description,
      // Ad-only page: kept out of search results, but its links are still followed.
      robots: { index: false, follow: true },
      alternates: { canonical: url },
      openGraph: {
        title: presell.meta.title,
        description: presell.meta.description,
        url,
        siteName: siteConfig.name,
        images: [image],
        locale: "en_US",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: presell.meta.title,
        description: presell.meta.description,
        images: [image.url],
      },
    };
  }

  const content = getLanguagePage(slug);
  if (!content) {
    return {};
  }

  // Share image: the course tour poster instead of the site-wide image.
  const base = metadataFor(content.path);
  const { poster, width, height } = content.media.video;
  const shareImage = { url: absoluteUrl(poster), width, height, alt: `${content.courseName} course tour` };

  return {
    ...base,
    openGraph: { ...base.openGraph, images: [shareImage] },
    twitter: { ...base.twitter, images: [shareImage.url] },
  };
}

export default async function SlugPage({ params }: PageProps) {
  const { slug } = await params;

  const presell = getPresellPage(slug);
  if (presell) {
    return <PresellPage content={presell} />;
  }

  const content = getLanguagePage(slug);
  if (!content) {
    notFound();
  }

  return <LanguageLandingPage content={content} />;
}
