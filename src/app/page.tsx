import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { AffiliateButton } from "@/components/AffiliateButton";
import { Faq } from "@/components/Faq";
import { AffiliateDisclosureNotice, IndependenceNotice } from "@/components/Notice";
import { Section } from "@/components/Section";
import { StructuredData } from "@/components/StructuredData";
import { homeContent, homeFaqs } from "@/content/home";
import { siteConfig } from "@/config/site";
import { absoluteUrl, metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/");

export default function HomePage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteConfig.name,
          url: absoluteUrl("/"),
          description: siteConfig.defaultDescription,
          publisher: { "@type": "Person", name: siteConfig.ownerName },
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#fbfaf7] via-[#fbfaf7]/92 to-[#fbfaf7]/25" />
        </div>
        <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              Independent editorial guide
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-normal text-slate-950 sm:text-6xl">
              {homeContent.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              {homeContent.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/online-language-learning"
                style={{ color: "#ffffff" }}
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Explore the Language-Learning Guide
              </Link>
              <Link
                href="/rocket-languages-overview"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                Read Our Rocket Languages Overview
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Section title="Purpose of This Website" tone="white">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <p className="text-lg leading-8 text-slate-700">{homeContent.sitePurpose}</p>
          <IndependenceNotice />
        </div>
      </Section>

      <Section title="Main Ways to Learn Languages Online">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {homeContent.learningMethods.map((method) => (
            <article key={method} className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-950">{method}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Compare how this format supports your schedule, practice needs, and target
                language before choosing a program.
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Criteria Used to Evaluate Platforms" tone="mint">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {homeContent.evaluationCriteria.map((criterion) => (
            <li key={criterion} className="rounded-lg bg-white p-4 text-sm font-medium text-slate-800">
              {criterion}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Rocket Languages Overview" tone="white">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="prose-site max-w-3xl">
            <p>
              The Rocket Languages overview is written as an independent informational page. It
              avoids personal-experience claims and keeps uncertain product details behind safe
              verification language.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/rocket-languages-overview"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                Read the Overview
              </Link>
              <AffiliateButton label="Visit the Provider's Website" />
            </div>
          </div>
          <div className="grid gap-4">
            <AffiliateDisclosureNotice />
            <IndependenceNotice />
          </div>
        </div>
      </Section>

      <Section title="A Practical Course-Selection Guide">
        <ol className="grid gap-4 md:grid-cols-2">
          {homeContent.choosingSteps.map((step) => (
            <li key={step} className="rounded-lg border border-slate-200 bg-white p-5 text-slate-700">
              {step}
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Frequently Asked Questions" tone="white">
        <Faq items={homeFaqs} />
      </Section>

      <Section title="Continue Reading" tone="mint">
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/online-language-learning" className="rounded-lg bg-white p-6 hover:shadow-md">
            <h3 className="text-xl font-semibold text-slate-950">
              How to Choose an Online Language-Learning Program
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Compare course formats, practice styles, payment models, and key questions.
            </p>
          </Link>
          <Link href="/rocket-languages-overview" className="rounded-lg bg-white p-6 hover:shadow-md">
            <h3 className="text-xl font-semibold text-slate-950">
              Rocket Languages Overview
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Review the provider page with clear verification notes and safe fallbacks.
            </p>
          </Link>
        </div>
      </Section>
    </>
  );
}
