import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CourseTourVideo } from "@/components/CourseTourVideo";
import { Faq } from "@/components/Faq";
import { FeatureShowcase, ZoomableScreenshot } from "@/components/FeatureShowcase";
import { AffiliateDisclosureNotice, CtaDisclosure } from "@/components/Notice";
import { OfficialFactCard } from "@/components/OfficialFactCard";
import { PricingJumpLink } from "@/components/PricingJumpLink";
import { RocketCta } from "@/components/RocketCta";
import { Section } from "@/components/Section";
import { SourceList } from "@/components/SourceList";
import { StructuredData } from "@/components/StructuredData";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/metadata";
import type { CoursePackage, LanguagePageContent } from "@/types/content";

const PRICING_SECTION_ID = "levels-and-pricing";

/** Shown instead of a figure that has not been confirmed against an official source. */
const UNCONFIRMED = "See the official page";

const packageColumns: { key: keyof Omit<CoursePackage, "name" | "sourceIds">; label: string }[] = [
  { key: "lessonHours", label: "Lesson time (hours)" },
  { key: "audioLessons", label: "Audio lessons" },
  { key: "languageLessons", label: "Language lessons" },
  { key: "cultureLessons", label: "Culture lessons" },
  { key: "practiceConversations", label: "Practice conversations" },
  { key: "voicePhrases", label: "Voice-recognition phrases" },
  { key: "listPrice", label: "List price (USD)" },
];

function CheckList({ items, marker }: { items: string[]; marker: string }) {
  return (
    <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-700">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden="true" className="font-semibold text-slate-500">
            {marker}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function PackageTable({ packages, caption }: { packages: CoursePackage[]; caption: string }) {
  return (
    <>
      {/* Phones: one card per package. */}
      <div className="grid gap-4 md:hidden">
        {packages.map((item) => (
          <article key={item.name} className="rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-950">{item.name}</h3>
            <dl className="mt-3 grid gap-2 text-sm">
              {packageColumns.map((column) => (
                <div key={column.key} className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-600">{column.label}</dt>
                  <dd className="text-right font-semibold text-slate-950">
                    {item[column.key] || UNCONFIRMED}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      {/* Tablets and up: a regular table. */}
      <div className="hidden overflow-x-auto rounded-lg border border-slate-200 bg-white md:block">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-[0.08em] text-slate-600">
              <th scope="col" className="px-4 py-3 font-semibold">
                Package
              </th>
              {packageColumns.map((column) => (
                <th key={column.key} scope="col" className="px-4 py-3 text-right font-semibold">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {packages.map((item) => (
              <tr key={item.name} className="border-b border-slate-100 last:border-b-0">
                <th scope="row" className="whitespace-nowrap px-4 py-4 font-semibold text-slate-950">
                  {item.name}
                </th>
                {packageColumns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-4 py-4 text-right tabular-nums ${
                      column.key === "listPrice" ? "font-semibold text-slate-950" : "text-slate-700"
                    }`}
                  >
                    {item[column.key] || UNCONFIRMED}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/**
 * Template for a paid-search landing page about one language. All text comes from
 * `src/content/languages/<language>.ts`; nothing language-specific lives in this file.
 */
export function LanguageLandingPage({ content }: { content: LanguagePageContent }) {
  const pageUrl = absoluteUrl(content.path);
  const locationPrefix = `learn-${content.language}`;

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: content.hero.title,
          description: content.meta.description,
          dateModified: content.verifiedAt,
          author: { "@type": "Person", name: siteConfig.ownerName },
          publisher: { "@type": "Organization", name: siteConfig.name },
          mainEntityOfPage: pageUrl,
        }}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: content.navLabel, item: pageUrl },
          ],
        }}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: `${content.courseName} course tour`,
          description: content.media.video.caption,
          thumbnailUrl: [absoluteUrl(content.media.video.poster)],
          contentUrl: absoluteUrl(content.media.video.src),
          uploadDate: content.media.video.recordedAt,
          duration: content.media.video.duration,
          width: content.media.video.width,
          height: content.media.video.height,
        }}
      />
      <Breadcrumbs current={content.navLabel} />
      <article>
        <section className="px-4 pb-8 pt-6 sm:px-6 sm:pt-8 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                {content.hero.eyebrow}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-normal text-slate-950 sm:mt-4 sm:text-5xl">
                {content.hero.title}
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-700 sm:mt-5 sm:text-lg sm:leading-8">
                {content.hero.subtitle}
              </p>
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
                <RocketCta
                  variant="free-trial"
                  language={content.language}
                  label={content.hero.primaryCta}
                  location={`${locationPrefix} hero`}
                />
                <a
                  href={`#${PRICING_SECTION_ID}`}
                  className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-900 hover:border-slate-400"
                >
                  {content.hero.secondaryCta}
                </a>
              </div>
              <div className="mt-4 grid gap-1">
                <p className="max-w-xl text-xs leading-5 text-slate-600">
                  {content.hero.destinationNote}
                </p>
                <CtaDisclosure />
              </div>
            </div>
          </div>
        </section>

        <section aria-label={`${content.courseName} course tour video`} className="px-4 pb-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <CourseTourVideo
              src={content.media.video.src}
              poster={content.media.video.poster}
              caption={content.media.video.caption}
              width={content.media.video.width}
              height={content.media.video.height}
              label={`${content.courseName} course tour`}
            />
          </div>
        </section>

        <Section title={content.paths.title} tone="white">
          <p className="max-w-3xl text-sm leading-6 text-slate-700">{content.paths.introduction}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {content.paths.items.map((path) => (
              <article key={path.id} className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="text-xl font-semibold text-slate-950">{path.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{path.summary}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                      Pros
                    </p>
                    <CheckList items={path.pros} marker="+" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
                      Cons
                    </p>
                    <CheckList items={path.cons} marker="−" />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-600">{content.paths.note}</p>
        </Section>

        <Section title={content.structured.title} tone="mint">
          <div className="grid max-w-3xl gap-4 text-sm leading-6 text-slate-700">
            {content.structured.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {content.structured.points.map((point) => (
              <article key={point.title} className="rounded-lg bg-white p-6">
                <h3 className="text-lg font-semibold text-slate-950">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{point.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid max-w-3xl gap-4 text-sm leading-6 text-slate-700">
            <p>{content.structured.languageNote}</p>
            <p className="rounded-lg bg-white p-4">{content.structured.caveat}</p>
          </div>
        </Section>

        <Section title={content.organization.title} tone="white">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-center">
            <div className="grid max-w-3xl gap-4 text-sm leading-6 text-slate-700">
              {content.organization.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <figure>
              <ZoomableScreenshot
                image={content.media.dashboardImage}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="rounded-lg border border-slate-200 shadow-sm"
              />
              <figcaption className="mt-2 text-xs leading-5 text-slate-500">
                {content.includes.screenshotCredit}
              </figcaption>
            </figure>
          </div>
        </Section>

        <Section title={content.includes.title} tone="light">
          <p className="max-w-3xl text-sm leading-6 text-slate-700">
            {content.includes.introduction}
          </p>
          <div className="mt-6">
            <FeatureShowcase
              features={content.media.features}
              credit={content.includes.screenshotCredit}
            />
          </div>
          <div className="mt-8">
            <PricingJumpLink
              href={`#${PRICING_SECTION_ID}`}
              label={content.hero.secondaryCta}
              placement="features"
            />
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {content.includes.items.map((item) => (
              <OfficialFactCard key={item.title} {...item} />
            ))}
          </div>
          {content.includes.rating ? (
            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <OfficialFactCard {...content.includes.rating} />
              <p className="self-center text-sm leading-6 text-slate-600 lg:col-span-2">
                {content.includes.ratingNote}
              </p>
            </div>
          ) : null}
        </Section>

        <Section id={PRICING_SECTION_ID} title={content.pricing.title} tone="mint">
          <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-start">
            <p className="max-w-3xl text-sm leading-6 text-slate-700">
              {content.pricing.introduction}
            </p>
            <figure className="w-full max-w-[520px] lg:max-w-none">
              <ZoomableScreenshot
                image={content.media.levelsImage}
                sizes="(min-width: 1024px) 460px, (min-width: 560px) 520px, 100vw"
                className="rounded-lg border border-slate-200 shadow-sm"
              />
              <figcaption className="mt-2 text-xs leading-5 text-slate-500">
                {content.includes.screenshotCredit}
              </figcaption>
            </figure>
          </div>
          <div className="mt-6">
            <PackageTable packages={content.pricing.packages} caption={content.pricing.title} />
          </div>
          <ul className="mt-5 grid max-w-3xl gap-1 text-sm leading-6 text-slate-600">
            {content.pricing.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <p className="max-w-3xl text-sm leading-6 text-slate-700">
              {content.pricing.ctaSupportText}
            </p>
            <div>
              <RocketCta
                variant="free-trial"
                language={content.language}
                label={content.hero.primaryCta}
                location={`${locationPrefix} pricing`}
              />
            </div>
            <CtaDisclosure />
          </div>
        </Section>

        {content.firstImpressions.trim() ? (
          <Section title="First Impressions From the Site Owner" tone="light">
            <div className="grid max-w-3xl gap-4 text-sm leading-6 text-slate-700">
              {content.firstImpressions
                .split(/\n\s*\n/)
                .map((paragraph) => paragraph.trim())
                .filter(Boolean)
                .map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
            <p className="mt-4 max-w-3xl text-xs leading-5 text-slate-500">
              This is the personal opinion of the person who runs this website, based on using the
              course. It is not a statement from Rocket Languages.
            </p>
          </Section>
        ) : null}

        <Section title={content.fit.title} tone="white">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-lg font-semibold text-slate-950">{content.fit.goodFitTitle}</h3>
              <CheckList items={content.fit.goodFit} marker="+" />
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-950">{content.fit.notFitTitle}</h3>
              <CheckList items={content.fit.notFit} marker="−" />
            </div>
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-600">{content.fit.note}</p>
        </Section>

        <Section title="Frequently Asked Questions" tone="mint">
          <Faq items={content.faq} />
        </Section>

        <Section title={content.finalCta.title} tone="white">
          <p className="max-w-3xl text-sm leading-6 text-slate-700">{content.finalCta.paragraph}</p>
          <div className="mt-6 grid gap-3">
            <div>
              <RocketCta
                variant="free-trial"
                language={content.language}
                label={content.hero.primaryCta}
                location={`${locationPrefix} final`}
              />
            </div>
            <p className="max-w-xl text-xs leading-5 text-slate-600">
              {content.hero.destinationNote}
            </p>
          </div>
          <div className="mt-8 grid max-w-3xl gap-3">
            <aside className="rounded-lg border border-teal-200 bg-teal-50 p-4 text-sm font-medium leading-6 text-teal-950">
              {content.independentNotice}
            </aside>
            <AffiliateDisclosureNotice />
          </div>
        </Section>

        <Section title="Sources and Verification" tone="light">
          <SourceList intro={content.sourcesIntro} sources={content.sources} />
        </Section>
      </article>
    </>
  );
}
