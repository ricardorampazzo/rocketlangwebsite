import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { howWeEvaluateContent } from "@/content/how-we-evaluate";
import { metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/how-we-evaluate");

export default function HowWeEvaluatePage() {
  return (
    <>
      <Breadcrumbs current="How We Evaluate" />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
            Methodology
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            {howWeEvaluateContent.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">{howWeEvaluateContent.intro}</p>
        </div>
      </section>
      <Section title="Criteria" tone="white">
        <div className="grid gap-4 md:grid-cols-2">
          {howWeEvaluateContent.criteria.map((item) => (
            <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-semibold text-slate-950">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section title="Disclosure" tone="mint">
        <p className="max-w-3xl rounded-lg bg-white p-6 text-sm leading-6 text-slate-700">
          {howWeEvaluateContent.disclosure}
        </p>
      </Section>
    </>
  );
}
