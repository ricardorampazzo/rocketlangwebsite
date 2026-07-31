import type { Metadata } from "next";
import { AffiliateButton } from "@/components/AffiliateButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { AffiliateDisclosureNotice, IndependenceNotice } from "@/components/Notice";
import { Section } from "@/components/Section";
import { StructuredData } from "@/components/StructuredData";
import { safeMissingDetailsMessage } from "@/config/affiliate";
import { siteConfig } from "@/config/site";
import {
  rocketFaqs,
  rocketLanguagesContent,
  rocketOverviewSections,
} from "@/content/rocket-languages";
import { absoluteUrl, metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/rocket-languages-overview");

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
      {items.length > 0 ? (
        <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm leading-6 text-slate-600">{safeMissingDetailsMessage}</p>
      )}
    </section>
  );
}

function DetailText({ title, value }: { title: string; value: string }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
      <p className="mt-4 text-sm leading-6 text-slate-600">
        {value || safeMissingDetailsMessage}
      </p>
    </section>
  );
}

export default function RocketLanguagesOverviewPage() {
  const checked = rocketLanguagesContent.lastVerifiedAt || safeMissingDetailsMessage;

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline:
            "Rocket Languages Overview: Features, Learning Format and Important Considerations",
          description:
            "Independent informational overview with source-aware sections and safe fallbacks for unconfirmed details.",
          author: { "@type": "Person", name: siteConfig.ownerName },
          publisher: { "@type": "Organization", name: siteConfig.name },
          mainEntityOfPage: absoluteUrl("/rocket-languages-overview"),
        }}
      />
      <Breadcrumbs current="Rocket Languages Overview" />
      <article>
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              Provider overview
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
              Rocket Languages Overview: Features, Learning Format and Important Considerations
            </h1>
            <p className="mt-6 rounded-lg border border-teal-200 bg-teal-50 p-4 text-sm font-semibold leading-6 text-teal-950">
              This is an independent informational website and is not the official Rocket Languages
              website.
            </p>
            <p className="mt-4 text-sm font-medium text-slate-700">
              Information last checked: {checked}
            </p>
          </div>
        </section>

        <Section title="Overview Sections" tone="white">
          <div className="grid gap-5">
            {rocketOverviewSections.map((section) => (
              <section key={section.title} className="rounded-lg border border-slate-200 bg-white p-6">
                <h2 className="text-xl font-semibold text-slate-950">{section.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{section.body}</p>
              </section>
            ))}
          </div>
        </Section>

        <Section title="Current Provider Details to Confirm" tone="mint">
          <div className="grid gap-5 md:grid-cols-2">
            <DetailList title="Available Languages" items={rocketLanguagesContent.availableLanguages} />
            <DetailList title="Learning Features" items={rocketLanguagesContent.learningFeatures} />
            <DetailList title="Device Access" items={rocketLanguagesContent.supportedDevices} />
            <DetailText title="Payment Model" value={rocketLanguagesContent.pricingSummary} />
            <DetailText title="Refund Policy" value={rocketLanguagesContent.refundPolicySummary} />
          </div>
        </Section>

        <Section title="Sources and Verification" tone="white">
          {rocketLanguagesContent.sources.length > 0 ? (
            <div className="grid gap-4">
              {rocketLanguagesContent.sources.map((source) => (
                <article key={source.url} className="rounded-lg border border-slate-200 bg-white p-6">
                  <h2 className="text-lg font-semibold text-slate-950">{source.title}</h2>
                  <p className="mt-2 text-sm text-slate-600">Verified at: {source.verifiedAt}</p>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="nofollow noopener"
                    className="mt-3 inline-flex text-sm font-semibold text-teal-700 hover:text-teal-900"
                  >
                    Open source
                  </a>
                  <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
                    {source.supports.map((claim) => (
                      <li key={claim}>{claim}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-6 text-slate-600">
              {safeMissingDetailsMessage}
            </p>
          )}
        </Section>

        <Section title="Check Current Information" tone="mint">
          <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="max-w-3xl text-sm leading-6 text-slate-700">
                Before making a purchase or starting a course, confirm current course options,
                available languages, pricing, device access, and refund terms directly with the
                provider.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <AffiliateButton label="View Current Course Options" />
                <AffiliateButton label="Check Current Pricing" />
                <AffiliateButton label="See Available Languages" />
              </div>
            </div>
            <div className="grid gap-4">
              <AffiliateDisclosureNotice />
              <IndependenceNotice />
            </div>
          </div>
        </Section>

        <Section title="Frequently Asked Questions" tone="white">
          <Faq items={rocketFaqs} />
        </Section>
      </article>
    </>
  );
}
