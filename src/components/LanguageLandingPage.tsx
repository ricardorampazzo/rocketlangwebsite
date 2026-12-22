import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CourseTourVideo } from "@/components/CourseTourVideo";
import { Faq } from "@/components/Faq";
import { FeatureShowcase, ZoomableScreenshot } from "@/components/FeatureShowcase";
import { AffiliateDisclosureNotice, CtaDisclosure } from "@/components/Notice";
import { OfficialFactCard } from "@/components/OfficialFactCard";
import { RocketCta } from "@/components/RocketCta";
import { Section } from "@/components/Section";
import { SourceList } from "@/components/SourceList";
import { StickyCta } from "@/components/StickyCta";
import { StructuredData } from "@/components/StructuredData";
import { siteConfig } from "@/config/site";
import { SECTION_IDS } from "@/content/languages/shared";
import { absoluteUrl } from "@/lib/metadata";
import type { ComparisonCell, CoursePackage, LanguagePageContent } from "@/types/content";

const PRICING_SECTION_ID = SECTION_IDS.pricing;
const HERO_CTA_ID = "hero-cta";
const FINAL_CTA_ID = "final-cta";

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

const LEVEL_MARK: Record<ComparisonCell["level"], { mark: string; label: string; className: string }> = {
  good: { mark: "✓", label: "Strong point:", className: "text-teal-700" },
  mixed: { mark: "~", label: "Partly:", className: "text-amber-700" },
  weak: { mark: "✗", label: "Weak point:", className: "text-rose-700" },
  text: { mark: "", label: "", className: "" },
};

function ComparisonTable({
  columns,
  rows,
  caption,
}: {
  columns: string[];
  rows: LanguagePageContent["paths"]["comparison"]["rows"];
  caption: string;
}) {
  return (
    // Scrolls sideways inside its own box on narrow screens; the page itself never does.
    // "relative" matters: it makes this box the containing block of the absolutely positioned
    // sr-only labels, which would otherwise escape the clipping and widen the whole page.
    <div className="relative overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-700">
            <th scope="col" className="sticky left-0 z-10 w-28 bg-slate-50 px-3 py-3 font-semibold">
              <span className="sr-only">Criterion</span>
            </th>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-3 py-3 align-bottom font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-slate-100 last:border-b-0">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-white px-3 py-3 align-top text-xs font-semibold uppercase tracking-[0.08em] text-slate-600"
              >
                {row.label}
              </th>
              {row.cells.map((item, index) => {
                const level = LEVEL_MARK[item.level];
                return (
                  <td key={columns[index]} className="px-3 py-3 align-top leading-5 text-slate-700">
                    {level.mark ? (
                      <>
                        <span aria-hidden="true" className={`mr-1 font-bold ${level.className}`}>
                          {level.mark}
                        </span>
                        <span className="sr-only">{level.label} </span>
                      </>
                    ) : null}
                    {item.text}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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
      <div className="relative hidden overflow-x-auto rounded-lg border border-slate-200 bg-white md:block">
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
  // Sent as `creative` on every affiliate link of the guide.
  const creative = `guide-${content.language}`;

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
              <p className="mt-2 text-xs font-medium text-slate-500 sm:text-sm">
                {content.hero.updatedLabel}
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700 sm:mt-5 sm:text-lg sm:leading-8">
                {content.hero.subtitle}
              </p>
              <div id={HERO_CTA_ID} className="mt-6 flex flex-wrap gap-3 sm:mt-7">
                <RocketCta
                  variant="free-trial"
                  language={content.language}
                  label={content.hero.primaryCta}
                  location={`${locationPrefix} hero`}
                  placement="hero"
                  creative={creative}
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

        <section aria-label={content.inShort.title} className="px-4 pb-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl rounded-lg border border-teal-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                {content.inShort.title}
              </h2>
              <dl className="mt-3 grid gap-2 text-sm leading-6 text-slate-700">
                {content.inShort.items.map((item) => (
                  <div key={item.label} className="sm:flex sm:gap-3">
                    <dt className="shrink-0 font-semibold text-slate-950 sm:w-28">{item.label}</dt>
                    <dd>{item.text}</dd>
                  </div>
                ))}
              </dl>
              <nav aria-label="Jump to section" className="mt-3 border-t border-slate-100 pt-3">
                <ul className="flex flex-wrap gap-x-2 gap-y-1 text-sm font-semibold">
                  {content.inShort.links.map((link, index) => (
                    <li key={link.href} className="flex items-center gap-2">
                      {index > 0 ? (
                        <span aria-hidden="true" className="text-slate-400">
                          ·
                        </span>
                      ) : null}
                      <a href={link.href} className="text-teal-800 underline underline-offset-2">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        <section aria-label={`${content.courseName} course tour video`} className="px-4 pb-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <CourseTourVideo
              src={content.media.video.src}
              mobileSrc={content.media.video.mobileSrc}
              poster={content.media.video.poster}
              caption={content.media.video.caption}
              width={content.media.video.width}
              height={content.media.video.height}
              startAt={content.media.video.startAt}
              label={`${content.courseName} course tour`}
            />
          </div>
        </section>

        <Section title={content.paths.title} tone="white">
          <p className="max-w-3xl text-sm leading-6 text-slate-700">{content.paths.introduction}</p>
          <div className="mt-6">
            <ComparisonTable
              columns={content.paths.items.map((path) => path.title)}
              rows={content.paths.comparison.rows}
              caption={content.paths.comparison.caption}
            />
            <p className="mt-2 text-xs leading-5 text-slate-500">
              {content.paths.comparison.legend}
              <span className="md:hidden"> · Swipe the table sideways to compare.</span>
            </p>
          </div>
          <details className="group mt-6 rounded-lg border border-slate-200 bg-white">
            <summary className="cursor-pointer list-none px-5 py-4 text-sm font-semibold text-teal-800 marker:hidden">
              <span className="group-open:hidden">See the full pros and cons</span>
              <span className="hidden group-open:inline">Hide the full pros and cons</span>
            </summary>
            <div className="grid gap-4 border-t border-slate-100 p-4 md:grid-cols-2 sm:p-5">
              {content.paths.items.map((path) => (
                <article key={path.id} className="rounded-lg border border-slate-200 bg-white p-5">
                  <h3 className="text-lg font-semibold text-slate-950">{path.title}</h3>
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
          </details>
          <p className="mt-5 text-sm leading-6 text-slate-600">{content.paths.note}</p>
        </Section>

        <Section title={content.structured.title} tone="mint">
          <p className="max-w-3xl text-sm leading-6 text-slate-700">
            {content.structured.paragraphs[0]}
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {content.structured.points.map((point) => (
              <article key={point.title} className="rounded-lg bg-white p-5">
                <h3 className="text-lg font-semibold text-slate-950">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{point.description}</p>
              </article>
            ))}
          </div>
          <details className="group mt-6 max-w-3xl">
            <summary className="cursor-pointer list-none text-sm font-semibold text-teal-800 underline underline-offset-2 marker:hidden">
              <span className="group-open:hidden">Read more</span>
              <span className="hidden group-open:inline">Read less</span>
            </summary>
            <div className="mt-4 grid gap-4 text-sm leading-6 text-slate-700">
              {content.structured.paragraphs.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{content.structured.languageNote}</p>
            </div>
          </details>
          {/* Kept visible on purpose: it is the guide's "no fluency promise". */}
          <p className="mt-6 max-w-3xl rounded-lg bg-white p-4 text-sm leading-6 text-slate-700">
            {content.structured.caveat}
          </p>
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
            <a
              href={`#${PRICING_SECTION_ID}`}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-900 hover:border-slate-400"
            >
              {content.hero.secondaryCta}
            </a>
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
                placement="mid"
                creative={creative}
              />
            </div>
            <div className="grid gap-1">
              <p className="max-w-xl text-xs leading-5 text-slate-600">
                {content.hero.destinationNote}
              </p>
              <CtaDisclosure />
            </div>
          </div>
        </Section>

        {/* After the prices on purpose: keeps the price table in the first half of the page on
            phones, and the levels and modules read naturally right after the level packages. */}
        <Section title={content.organization.title} tone="light">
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

        {content.firstImpressions.trim() ? (
          <Section title="First Impressions From the Site Owner" tone="mint">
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

        <Section id={SECTION_IDS.fit} title={content.fit.title} tone="white">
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

        <Section id={SECTION_IDS.faq} title="Frequently Asked Questions" tone="mint">
          <Faq items={content.faq} />
        </Section>

        <Section title={content.finalCta.title} tone="white">
          <p className="max-w-3xl text-sm leading-6 text-slate-700">{content.finalCta.paragraph}</p>
          <div id={FINAL_CTA_ID} className="mt-6 grid gap-3">
            <div>
              <RocketCta
                variant="free-trial"
                language={content.language}
                label={content.hero.primaryCta}
                location={`${locationPrefix} final`}
                placement="final"
                creative={creative}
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
      <StickyCta
        heroAnchorId={HERO_CTA_ID}
        finalAnchorId={FINAL_CTA_ID}
        language={content.language}
        label={content.hero.primaryCta}
        location={`${locationPrefix} sticky`}
        creative={creative}
      />
    </>
  );
}
