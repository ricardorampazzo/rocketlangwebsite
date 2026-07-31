import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { evaluationCriteria, editorialPrinciples } from "@/content/legal";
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
            How We Evaluate Online Language-Learning Options
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            The goal is to organize information clearly, identify important questions, and avoid
            unsupported claims. The site does not guarantee results and does not rank providers
            with ratings or stars.
          </p>
        </div>
      </section>
      <Section title="Evaluation Criteria" tone="white">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {evaluationCriteria.map((item) => (
            <li key={item} className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-800">
              {item}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Editorial Limits" tone="mint">
        <ul className="grid gap-3">
          {editorialPrinciples.map((item) => (
            <li key={item} className="rounded-lg bg-white p-4 text-sm text-slate-800">
              {item}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
