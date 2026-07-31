import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { affiliateConfig, affiliateDisclosure } from "@/config/affiliate";
import { metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/affiliate-disclosure");

export default function AffiliateDisclosurePage() {
  return (
    <>
      <Breadcrumbs current="Affiliate Disclosure" />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
            Disclosure
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            Affiliate Disclosure
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            This page explains how affiliate links may be used on this independent informational
            website.
          </p>
        </div>
      </section>
      <Section title="Current Affiliate Mode" tone="white">
        <p className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-6 text-slate-700">
          {affiliateConfig.affiliateMode
            ? affiliateDisclosure
            : "Affiliate mode is currently disabled. This website is not currently using affiliate links."}
        </p>
      </Section>
      <Section title="How Affiliate Links May Work" tone="mint">
        <div className="grid gap-4">
          {[
            "This website may earn a commission if a visitor makes a purchase through certain links.",
            "A commission should not increase the price paid by the visitor.",
            "Affiliate compensation should not determine editorial conclusions.",
            "Prices, course details, availability, and conditions should be confirmed directly with the provider.",
            "Not every external link is necessarily an affiliate link.",
          ].map((item) => (
            <p key={item} className="rounded-lg bg-white p-4 text-sm leading-6 text-slate-700">
              {item}
            </p>
          ))}
        </div>
      </Section>
    </>
  );
}
