import Link from "next/link";
import { CourseTourVideo } from "@/components/CourseTourVideo";
import { ZoomableScreenshot } from "@/components/FeatureShowcase";
import { RocketCta } from "@/components/RocketCta";
import { StickyCta } from "@/components/StickyCta";
import { affiliateConfig, affiliateDisclosure } from "@/config/affiliate";
import type { PresellPageContent } from "@/types/content";

const HERO_CTA_ID = "hero-cta";
const FINAL_CTA_ID = "final-cta";

/** Destination note plus a short affiliate line, right under a button. */
function ButtonNote({ note }: { note: string }) {
  return (
    <p className="max-w-xl text-xs leading-5 text-slate-600">
      {note}
      {affiliateConfig.affiliateMode ? (
        <>
          {" "}
          Affiliate link ·{" "}
          <Link href="/affiliate-disclosure" className="font-semibold text-teal-800 underline">
            Disclosure
          </Link>
        </>
      ) : null}
    </p>
  );
}

function Block({
  children,
  tone = "light",
  labelledBy,
}: {
  children: React.ReactNode;
  tone?: "light" | "white" | "mint";
  labelledBy?: string;
}) {
  const toneClass =
    tone === "white" ? "bg-white" : tone === "mint" ? "bg-[#e8f4ef]" : "bg-[#fbfaf7]";
  return (
    <section aria-labelledby={labelledBy} className={`${toneClass} px-4 py-6 sm:px-6 sm:py-12 lg:px-8`}>
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}

/**
 * Short presell for ad traffic: hero, video, three reasons, how the trial works, price and
 * guarantee, who it is not for, three questions and a final button. All text comes from
 * `src/content/presell/<language>.ts`. Every affiliate link carries `creative=<page>` and
 * `ad=<button position>`.
 */
export function PresellPage({ content }: { content: PresellPageContent }) {
  const prefix = content.creative;
  const cta = (placement: string) => (
    <RocketCta
      variant="free-trial"
      language={content.language}
      label={content.hero.cta}
      location={`${prefix} ${placement}`}
      placement={placement}
      creative={content.creative}
    />
  );

  return (
    <>
      <article>
        <section className="px-4 pb-5 pt-5 sm:px-6 sm:pb-10 sm:pt-12 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <h1 className="max-w-3xl text-3xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
              {content.hero.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              {content.hero.subtitle}
            </p>
            <div id={HERO_CTA_ID} className="mt-6">
              {cta("hero")}
            </div>
            <div className="mt-3">
              <ButtonNote note={content.hero.destinationNote} />
            </div>
          </div>
        </section>

        <section
          aria-label={`${content.courseName} course tour video`}
          className="px-4 pb-6 sm:px-6 sm:pb-12 lg:px-8"
        >
          <div className="mx-auto max-w-5xl">
            <CourseTourVideo
              src={content.video.src}
              mobileSrc={content.video.mobileSrc}
              poster={content.video.poster}
              caption={content.video.caption}
              width={content.video.width}
              height={content.video.height}
              startAt={content.video.startAt}
              label={`${content.courseName} course tour`}
            />
          </div>
        </section>

        <Block tone="white" labelledBy="reasons">
          <h2 id="reasons" className="text-2xl font-semibold text-slate-950 sm:text-3xl">
            {content.reasons.title}
          </h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-3 md:gap-4">
            {content.reasons.items.map((reason) => (
              <li
                key={reason.title}
                className="flex gap-3 rounded-lg border border-slate-200 bg-white p-3 md:flex-col md:p-4"
              >
                <div className="w-24 shrink-0 md:w-full">
                  <ZoomableScreenshot
                    image={reason.image}
                    sizes="(min-width: 768px) 30vw, 96px"
                    className="rounded border border-slate-200"
                  />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-950">{reason.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{reason.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            Screenshots: Rocket Languages member area, December 2026.
          </p>
        </Block>

        <Block tone="mint" labelledBy="trial-steps">
          <h2 id="trial-steps" className="text-2xl font-semibold text-slate-950 sm:text-3xl">
            {content.steps.title}
          </h2>
          <ol className="mt-4 grid gap-2 md:grid-cols-3 md:gap-3">
            {content.steps.items.map((step, index) => (
              <li key={step} className="flex items-center gap-3 rounded-lg bg-white px-3 py-2.5 text-sm leading-6 text-slate-700 md:items-start md:p-4">
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-700 text-sm font-semibold text-white"
                >
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4">{cta("steps")}</div>
          {affiliateConfig.affiliateMode ? (
            <p className="mt-2 text-xs leading-5 text-slate-600">
              Affiliate link ·{" "}
              <Link href="/affiliate-disclosure" className="font-semibold text-teal-800 underline">
                Disclosure
              </Link>
            </p>
          ) : null}
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-700">{content.priceLine}</p>
        </Block>

        <Block tone="white" labelledBy="not-for">
          <h2 id="not-for" className="text-xl font-semibold text-slate-950">
            {content.notFor.title}
          </h2>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-700">
            {content.notFor.items.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="font-semibold text-slate-500">
                  −
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 id="questions" className="mt-6 text-xl font-semibold text-slate-950">
            Questions
          </h2>
          <div className="mt-3 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
            {content.faq.map((item) => (
              <details key={item.question} className="group px-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold text-slate-950 marker:hidden">
                  {item.question}
                  <span aria-hidden="true" className="text-lg text-teal-700 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-4 text-sm leading-6 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </Block>

        <Block tone="mint" labelledBy="final">
          <h2 id="final" className="text-2xl font-semibold text-slate-950 sm:text-3xl">
            {content.finalCta.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-700">{content.finalCta.paragraph}</p>
          <div id={FINAL_CTA_ID} className="mt-5">
            {cta("final")}
          </div>
          <div className="mt-3">
            <ButtonNote note={content.hero.destinationNote} />
          </div>
          <p className="mt-4 text-sm text-slate-600">
            {content.guideLink.text}{" "}
            <Link href={content.guidePath} className="font-semibold text-teal-800 underline underline-offset-2">
              {content.guideLink.label}
            </Link>
          </p>
          {/* Same notices as the rest of the site, in one box to keep the page short. */}
          <aside className="mt-6 grid gap-2 rounded-lg border border-teal-200 bg-teal-50 p-4 text-xs leading-5 text-teal-950">
            <p>{content.independentNotice}</p>
            {affiliateConfig.affiliateMode ? <p>{affiliateDisclosure}</p> : null}
          </aside>
        </Block>
      </article>
      <StickyCta
        heroAnchorId={HERO_CTA_ID}
        finalAnchorId={FINAL_CTA_ID}
        language={content.language}
        label={content.hero.cta}
        location={`${prefix} sticky`}
        creative={content.creative}
      />
    </>
  );
}
