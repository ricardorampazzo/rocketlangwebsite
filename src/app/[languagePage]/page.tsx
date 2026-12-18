import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguageLandingPage } from "@/components/LanguageLandingPage";
import { getLanguagePage, languagePages } from "@/content/languages";
import { metadataFor } from "@/lib/metadata";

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

  return content ? metadataFor(content.path) : {};
}

export default async function LanguagePage({ params }: PageProps) {
  const { languagePage } = await params;
  const content = getLanguagePage(languagePage);

  if (!content) {
    notFound();
  }

  return <LanguageLandingPage content={content} />;
}
