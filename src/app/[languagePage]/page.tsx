import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguageLandingPage } from "@/components/LanguageLandingPage";
import { getLanguagePage, languagePages } from "@/content/languages";
import { absoluteUrl, metadataFor } from "@/lib/metadata";

// One statically generated page per entry in src/content/languages (/learn-spanish,
// /learn-french, ...). Any other single-segment URL is a 404.
export const dynamicParams = false;

type PageProps = { params: Promise<{ languagePage: string }> };

export function generateStaticParams() {
  return languagePages.map((page) => ({ languagePage: page.path.slice(1) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { languagePage } = await params;
  const content = getLanguagePage(languagePage);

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

export default async function LanguagePage({ params }: PageProps) {
  const { languagePage } = await params;
  const content = getLanguagePage(languagePage);

  if (!content) {
    notFound();
  }

  return <LanguageLandingPage content={content} />;
}
