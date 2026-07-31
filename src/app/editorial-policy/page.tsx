import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { editorialPrinciples, evaluationCriteria } from "@/content/legal";
import { metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/editorial-policy");

export default function EditorialPolicyPage() {
  return (
    <>
      <Breadcrumbs current="Editorial Policy" />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
            Editorial policy
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            Editorial Policy
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            This website publishes independent informational content about online
            language-learning options. The content is designed to help readers understand what to
            verify before choosing a provider.
          </p>
        </div>
      </section>
      <Section title="What We Review" tone="white">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {evaluationCriteria.map((item) => (
            <li key={item} className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-800">
              {item}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Editorial Standards" tone="mint">
        <ul className="grid gap-3">
          {editorialPrinciples.map((item) => (
            <li key={item} className="rounded-lg bg-white p-4 text-sm text-slate-800">
              {item}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Corrections" tone="white">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          Corrections, clearer sourcing, and updated provider details may be added when reliable
          information is available. Readers can submit correction requests through the contact page.
        </p>
      </Section>
    </>
  );
}
