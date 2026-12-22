import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BuyerChecklist } from "@/components/BuyerChecklist";
import { Faq } from "@/components/Faq";
import { AffiliateDisclosureNotice, IndependentNotice } from "@/components/Notice";
import { OfficialFactCard } from "@/components/OfficialFactCard";
import { ProductQuickSummary } from "@/components/ProductQuickSummary";
import { RocketCta } from "@/components/RocketCta";
import { Section } from "@/components/Section";
import { SourceList } from "@/components/SourceList";
import { StructuredData } from "@/components/StructuredData";
import { rocketLanguagesContent } from "@/content/rocket-languages";
import { siteConfig } from "@/config/site";
import { absoluteUrl, metadataFor } from "@/lib/metadata";

// Sent as `creative` on this page's affiliate links. /rocket-languages-review re-exports this
// page, so it uses the same value.
const CREATIVE = "rocket-languages-overview";

export const metadata: Metadata = {
  ...metadataFor("/rocket-languages-overview"),
  openGraph: {
    title: "Rocket Languages Overview: Features, Languages and Free Trial",
    description:
      "An independent, factual guide to the Rocket Languages course structure, pronunciation tools, language options, mobile access, lifetime access, pricing and refund policy.",
    url: absoluteUrl("/rocket-languages-overview"),
    siteName: siteConfig.name,
    images: [{ url: absoluteUrl(siteConfig.shareImage), width: siteConfig.shareImageWidth, height: siteConfig.shareImageHeight }],
    locale: "en_US",
    type: "website",
  },
};

export default function RocketLanguagesOverviewPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Rocket Languages Overview: Course Structure, Features and Buying Considerations",
          description:
            "A factual, independent overview of Rocket Languages covering course structure, voice recognition, audio lessons, language options, mobile access, lifetime access, pricing and refunds.",
          author: { "@type": "Person", name: siteConfig.ownerName },
          publisher: { "@type": "Organization", name: siteConfig.name },
          mainEntityOfPage: absoluteUrl("/rocket-languages-overview"),
        }}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            {
              "@type": "ListItem",
              position: 2,
              name: "Rocket Languages Overview",
              item: absoluteUrl("/rocket-languages-overview"),
            },
          ],
        }}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: rocketLanguagesContent.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <Breadcrumbs current="Rocket Languages Overview" />
      <article>
        <section className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <IndependentNotice />
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                Factual provider overview
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
                Rocket Languages Overview: Course Structure, Features and Buying Considerations
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-700">
                Rocket Languages is an online language-learning platform that combines structured
                course material with native-speaker audio, pronunciation practice, interactive
                conversations, grammar, vocabulary reinforcement and cultural context. This page
                explains what the provider officially states is included, how access works and
                which details should be checked before purchasing.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <RocketCta
                  variant="free-trial"
                  label="Try Rocket Languages Free"
                  location="overview hero primary"
                  placement="hero"
                  creative={CREATIVE}
                />
                <RocketCta
                  variant="pricing"
                  label="Check Current Courses and Pricing"
                  location="overview hero secondary"
                  placement="hero-pricing"
                  creative={CREATIVE}
                />
              </div>
              <div className="mt-5">
                <AffiliateDisclosureNotice />
              </div>
            </div>
            <ProductQuickSummary summary={rocketLanguagesContent.quickSummary} />
          </div>
        </section>

        <Section title="Key Facts Reported by Rocket Languages" tone="white">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {rocketLanguagesContent.trustFacts.map((fact) => (
              <OfficialFactCard key={fact.title} {...fact} />
            ))}
          </div>
        </Section>

        <Section title="What Is Rocket Languages?" tone="mint">
          <p className="max-w-4xl text-sm leading-6 text-slate-700">
            Rocket Languages is a digital language-learning provider created in 2004. Its official
            About page describes the company goal as helping people connect through language and
            culture. The platform offers courses for spoken languages, American Sign Language and
            English-learning options.
          </p>
        </Section>

        {rocketLanguagesContent.sections.slice(0, 5).map((section, index) => (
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
          </Section>
        ))}

        <Section title="Available Languages" tone="mint">
          <p className="max-w-3xl text-sm leading-6 text-slate-700">
            {rocketLanguagesContent.languages.introduction}
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-950">Three-level courses</h2>
              <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
                {rocketLanguagesContent.languages.threeLevelCourses.map((language) => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-950">Level 1 courses</h2>
              <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
                {rocketLanguagesContent.languages.levelOneCourses.map((language) => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 grid gap-4 text-sm leading-6 text-slate-700">
            <p className="rounded-lg bg-white p-4">{rocketLanguagesContent.languages.note}</p>
            <p className="rounded-lg bg-white p-4">{rocketLanguagesContent.languages.frameworkText}</p>
            <p className="rounded-lg bg-white p-4">{rocketLanguagesContent.languages.frameworkCaution}</p>
          </div>
        </Section>

        {rocketLanguagesContent.sections.slice(5).map((section, index) => (
          <Section key={section.id} title={section.title} tone={index % 2 === 0 ? "white" : "light"}>
            <div className="grid max-w-4xl gap-4 text-sm leading-6 text-slate-700">
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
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
                  location={`overview ${section.id}`}
                  placement={`mid-${section.id}`}
                  creative={CREATIVE}
                />
              </div>
            ) : null}
          </Section>
        ))}

        <Section title="Potential Advantages of the Course Format" tone="mint">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rocketLanguagesContent.advantages.map((item) => (
              <OfficialFactCard key={item.title} {...item} />
            ))}
          </div>
        </Section>

        <Section title="Limitations and Details to Check" tone="white">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rocketLanguagesContent.limitations.map((item) => (
              <OfficialFactCard key={item.title} {...item} />
            ))}
          </div>
        </Section>

        <Section title="Questions to Check Before You Buy" tone="mint">
          <BuyerChecklist items={rocketLanguagesContent.buyerChecklist} />
        </Section>

        <Section title="Frequently Asked Questions" tone="white">
          <Faq items={rocketLanguagesContent.faq} />
        </Section>

        <Section title="Sources and Verification" tone="mint">
          <SourceList
            intro={rocketLanguagesContent.sourcesIntro}
            sources={rocketLanguagesContent.sources}
          />
        </Section>

        <Section title="The Best Next Step Is to Explore the Course Yourself" tone="white">
          <p className="max-w-3xl text-sm leading-6 text-slate-700">
            Rocket Languages provides a free trial with sample lessons. Use it to inspect the
            lesson style, listen to the audio, review the available level and decide whether the
            format matches the way you want to study.
          </p>
          <div className="mt-6">
            <RocketCta
              variant="free-trial"
              label="Try Rocket Languages Free"
              location="overview final"
              placement="final"
              creative={CREATIVE}
            />
          </div>
        </Section>
      </article>
    </>
  );
}
