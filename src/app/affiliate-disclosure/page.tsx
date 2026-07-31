import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { rocketConfig } from "@/config/rocket";
import { metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/affiliate-disclosure");

const preApprovalText = [
  "This website is currently being prepared for editorial and partner review. It does not currently use an active Rocket Languages affiliate link.",
  "In the future, some external links may become affiliate links. If that happens, the website may earn a commission when a visitor makes a qualifying purchase, at no additional cost to the visitor.",
  "Affiliate relationships will not change the price paid by the customer and should not determine the factual information or limitations presented in our content.",
];

const affiliateText = [
  "Some links on this website are affiliate links. We may earn a commission if you make a qualifying purchase through one of these links, at no additional cost to you.",
  "This website is independently operated and is not the official Rocket Languages website. Product details, prices, offers and policies should be confirmed directly with the provider before purchasing.",
  "Affiliate compensation does not permit us to invent product features, guarantee outcomes or hide relevant limitations.",
];

export default function AffiliateDisclosurePage() {
  const paragraphs = rocketConfig.affiliateMode ? affiliateText : preApprovalText;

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
      <Section title={rocketConfig.affiliateMode ? "Affiliate Links" : "Pre-Approval Status"} tone="white">
        <div className="grid gap-4">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="rounded-lg border border-slate-200 bg-white p-6 text-sm leading-6 text-slate-700">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>
    </>
  );
}
