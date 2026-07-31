import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { IndependenceNotice } from "@/components/Notice";
import { Section } from "@/components/Section";
import { StructuredData } from "@/components/StructuredData";
import {
  choosingQuestions,
  learningGuideContent,
  learningGuideFaqs,
} from "@/content/learning-guide";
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
            "A neutral guide to online language-learning formats, pricing models, device access, cancellation, and refund questions.",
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
            <p className="mt-6 text-lg leading-8 text-slate-700">{learningGuideContent.intro}</p>
            <div className="mt-8">
              <IndependenceNotice />
            </div>
          </div>
        </section>

        <Section title="Common Online Learning Formats" tone="white">
          <div className="grid gap-5 md:grid-cols-2">
            {learningGuideContent.sections.map((section) => (
              <section key={section.title} className="rounded-lg border border-slate-200 bg-white p-6">
                <h2 className="text-xl font-semibold text-slate-950">{section.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{section.body}</p>
              </section>
            ))}
          </div>
        </Section>

        <Section title="Questions to Ask Before Choosing a Language Course" tone="mint">
          <ul className="grid gap-3 md:grid-cols-2">
            {choosingQuestions.map((question) => (
              <li key={question} className="rounded-lg bg-white p-4 text-sm font-medium text-slate-800">
                {question}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Frequently Asked Questions" tone="white">
          <Faq items={learningGuideFaqs} />
        </Section>

        <Section title="Next Step">
          <Link
            href="/rocket-languages-overview"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Read the Rocket Languages Overview
          </Link>
        </Section>
      </article>
    </>
  );
}
