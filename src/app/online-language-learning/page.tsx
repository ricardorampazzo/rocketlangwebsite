import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { StructuredData } from "@/components/StructuredData";
import { learningGuideContent } from "@/content/learning-guide";
import { siteConfig } from "@/config/site";
import { absoluteUrl, metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/online-language-learning");

export default function OnlineLanguageLearningPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: learningGuideContent.title,
          description:
            "A guide to matching an online language-learning course with language, level, lesson structure, speaking tools, access, pricing and refund policy.",
          author: { "@type": "Person", name: siteConfig.ownerName },
          publisher: { "@type": "Organization", name: siteConfig.name },
          mainEntityOfPage: absoluteUrl("/online-language-learning"),
        }}
      />
      <Breadcrumbs current="Learning Guide" />
      <article>
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              Learning guide
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
              {learningGuideContent.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              {learningGuideContent.intro}
            </p>
          </div>
        </section>

        <Section title="Course Selection Criteria" tone="white">
          <div className="grid gap-5 md:grid-cols-2">
            {learningGuideContent.sections.map((section) => (
              <section key={section.title} className="rounded-lg border border-slate-200 bg-white p-6">
                <h2 className="text-xl font-semibold text-slate-950">{section.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{section.body}</p>
              </section>
            ))}
          </div>
        </Section>

        <Section title="Next Step" tone="mint">
          <Link
            href="/rocket-languages-overview"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
          >
            {learningGuideContent.internalCta}
          </Link>
        </Section>
      </article>
    </>
  );
}
