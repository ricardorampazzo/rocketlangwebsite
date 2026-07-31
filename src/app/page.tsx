import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { IndependentNotice } from "@/components/Notice";
import { OfficialFactCard } from "@/components/OfficialFactCard";
import { RocketCta } from "@/components/RocketCta";
import { Section } from "@/components/Section";
import { StructuredData } from "@/components/StructuredData";
import { homeContent } from "@/content/home";
import { rocketLanguagesContent } from "@/content/rocket-languages";
import { siteConfig } from "@/config/site";
import { absoluteUrl, metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/");

export default function HomePage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: homeContent.metadata.title,
          url: absoluteUrl("/"),
          description: homeContent.metadata.description,
          publisher: { "@type": "Organization", name: siteConfig.name },
        }}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeContent.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0">
          <Image
            src="/language-learning-hero.png"
            alt="Abstract study materials and conversation shapes representing online language learning"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fbfaf7] via-[#fbfaf7]/92 to-[#fbfaf7]/30" />
        </div>
        <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              {homeContent.hero.eyebrow}
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-normal text-slate-950 sm:text-6xl">
              {homeContent.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              {homeContent.hero.description}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
              {homeContent.hero.microcopy}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <RocketCta
                variant="free-trial"
                label={homeContent.hero.primaryCta}
                location="home hero primary"
              />
              <Link
                href="/rocket-languages-overview"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                {homeContent.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <IndependentNotice />
        </div>
      </section>

      <Section title={homeContent.trustFactsTitle} tone="white">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {homeContent.trustFacts.map((fact) => (
            <OfficialFactCard key={fact.title} {...fact} />
          ))}
        </div>
        <p className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
          {homeContent.trustFactsNote}
        </p>
      </Section>

      <Section title={rocketLanguagesContent.quickSummary.heading} tone="mint">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {rocketLanguagesContent.quickSummary.rows.map((row) => (
            <article key={row.label} className="rounded-lg bg-white p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {row.label}
              </h3>
              <p className="mt-2 text-sm font-semibold text-slate-950">{row.value}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm leading-6 text-slate-700">
          {rocketLanguagesContent.quickSummary.footer}
        </p>
      </Section>

      {rocketLanguagesContent.sections.slice(0, 7).map((section, index) => (
        <Section key={section.id} title={section.title} tone={index % 2 === 0 ? "white" : "light"}>
          {section.introduction ? (
            <p className="max-w-3xl text-sm leading-6 text-slate-700">{section.introduction}</p>
          ) : null}
          {section.paragraphs ? (
            <div className="grid max-w-4xl gap-4 text-sm leading-6 text-slate-700">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          {section.items ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {section.items.map((item) => (
                <OfficialFactCard key={item.title} {...item} />
              ))}
            </div>
          ) : null}
          {section.note ? (
            <p className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
              {section.note}
            </p>
          ) : null}
          {section.cta ? (
            <div className="mt-6">
              <RocketCta
                variant={section.cta.variant}
                label={section.cta.label}
                location={`home ${section.id}`}
              />
            </div>
          ) : null}
        </Section>
      ))}

      <Section title={rocketLanguagesContent.languages.title} tone="mint">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          {rocketLanguagesContent.languages.introduction}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-950">Three-level courses</h3>
            <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
              {rocketLanguagesContent.languages.threeLevelCourses.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-950">Level 1 courses</h3>
            <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
              {rocketLanguagesContent.languages.levelOneCourses.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 rounded-lg bg-white p-4 text-sm leading-6 text-slate-700">
          {rocketLanguagesContent.languages.note}
        </p>
      </Section>

      <Section title={rocketLanguagesContent.suitability.title} tone="white">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          {rocketLanguagesContent.suitability.intro}
        </p>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {rocketLanguagesContent.suitability.items.map((item) => (
            <li key={item} className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-800">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-6 text-slate-700">
          {rocketLanguagesContent.suitability.note}
        </p>
      </Section>

      <Section title="Important Details to Consider" tone="mint">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rocketLanguagesContent.considerations.map((item) => (
            <OfficialFactCard key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section title="Frequently Asked Questions" tone="white">
        <Faq items={homeContent.faq} />
      </Section>

      <Section title={homeContent.finalCta.title} tone="mint">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">{homeContent.finalCta.text}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <RocketCta
            variant="free-trial"
            label={homeContent.finalCta.primaryCta}
            location="home final primary"
          />
          <RocketCta
            variant="pricing"
            label={homeContent.finalCta.secondaryCta}
            location="home final secondary"
          />
        </div>
      </Section>
    </>
  );
}
