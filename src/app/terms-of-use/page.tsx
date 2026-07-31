import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/terms-of-use");

export default function TermsOfUsePage() {
  return (
    <>
      <Breadcrumbs current="Terms of Use" />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
            Terms
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            By using this website, you agree to use it as an informational resource and to verify
            provider details directly before making decisions.
          </p>
        </div>
      </section>
      <Section title="Informational Content" tone="white">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          Content on this website is provided for general informational purposes. It is not a
          guarantee of results, a professional language-learning assessment, or legal, financial, or
          educational advice.
        </p>
      </Section>
      <Section title="Provider Information" tone="mint">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          Provider features, pricing, available languages, refund terms, and policies may change.
          Readers should confirm current information directly with the provider before purchase.
        </p>
      </Section>
      <Section title="External Websites" tone="white">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          External links are provided for convenience. This website does not control external
          websites and is not responsible for their content, availability, or policies.
        </p>
      </Section>
      <Section title="No Guaranteed Outcome" tone="mint">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          Language-learning outcomes depend on many personal and practical factors. This website
          does not promise fluency, speed, or any specific result.
        </p>
      </Section>
    </>
  );
}
