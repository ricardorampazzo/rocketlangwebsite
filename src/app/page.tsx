import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { CtaDisclosure, IndependenceNotice } from "@/components/Notice";
import { RocketCta } from "@/components/RocketCta";
import { Section } from "@/components/Section";
import { StructuredData } from "@/components/StructuredData";
import { homeContent } from "@/content/home";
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

      {/* Text-only hero: no heavy image above the fold. */}
      <section className="px-4 pb-10 pt-10 sm:px-6 sm:pt-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              {homeContent.hero.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-6xl">
              {homeContent.hero.title}
            </h1>
            <p className="mt-5 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              {homeContent.hero.description}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="choose-language" className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 id="choose-language" className="text-2xl font-semibold text-slate-950 sm:text-3xl">
            {homeContent.languagesTitle}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {homeContent.languages.map((language, index) => (
              <Link
                key={language.href}
                href={language.href}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <Image
                  src={language.image.src}
                  alt={language.image.alt}
                  width={language.image.width}
                  height={language.image.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  // The first card is usually on screen right away; the rest can wait.
                  loading={index === 0 ? "eager" : "lazy"}
                  className="block h-auto w-full border-b border-slate-200"
                />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-2xl font-semibold text-slate-950 group-hover:text-teal-800">
                    {language.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{language.description}</p>
                  {language.priceNote ? (
                    <p className="mt-3 text-xs font-medium text-slate-500">{language.priceNote}</p>
                  ) : null}
                  <span className="mt-4 text-sm font-semibold text-teal-800 underline underline-offset-2">
                    Read the {language.name} guide
                  </span>
                </div>
              </Link>
            ))}
            {homeContent.comingSoon.map((language) => (
              <div
                key={language.name}
                className="flex flex-col justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Coming soon
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-700">{language.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{language.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section title={homeContent.methods.title} tone="white">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          {homeContent.methods.introduction}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {homeContent.methods.items.map((method) => (
            <article key={method.title} className="rounded-lg border border-slate-200 bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-950">{method.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{method.summary}</p>
              {method.bestFor ? (
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-slate-950">Best for: </span>
                  {method.bestFor}
                </p>
              ) : null}
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm leading-6 text-slate-700">
          Full comparison:{" "}
          {homeContent.languages.map((language, index) => (
            <span key={language.href}>
              {index > 0 ? " · " : null}
              <Link href={language.href} className="font-semibold text-teal-800 underline underline-offset-2">
                {language.title}
              </Link>
            </span>
          ))}
        </p>
        <p className="mt-2 text-xs leading-5 text-slate-500">{homeContent.methods.note}</p>
      </Section>

      <Section title={homeContent.rocket.title} tone="mint">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">{homeContent.rocket.paragraph}</p>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {homeContent.rocket.facts.map((row) => (
            <div key={row.label} className="rounded-lg bg-white p-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {row.label}
              </dt>
              <dd className="mt-2 text-sm font-semibold text-slate-950">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs leading-5 text-slate-600">{homeContent.rocket.factsNote}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <RocketCta
            variant="free-trial"
            label={homeContent.rocket.cta}
            location="home rocket"
            placement="mid"
            creative="home"
          />
          <Link
            href={homeContent.rocket.overviewLink.href}
            className="text-sm font-semibold text-teal-800 underline underline-offset-2"
          >
            {homeContent.rocket.overviewLink.label}
          </Link>
        </div>
        <div className="mt-3 grid gap-1">
          <p className="max-w-xl text-xs leading-5 text-slate-600">
            {homeContent.rocket.destinationNote}
          </p>
          <CtaDisclosure />
        </div>
      </Section>

      <Section title="Frequently Asked Questions" tone="white">
        <Faq items={homeContent.faq} />
      </Section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <IndependenceNotice />
        </div>
      </section>
    </>
  );
}
