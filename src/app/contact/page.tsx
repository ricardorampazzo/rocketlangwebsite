import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { Section } from "@/components/Section";
import { siteConfig } from "@/config/site";
import { metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/contact");

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs current="Contact" />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
            Contact
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            Contact
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            Use this page for editorial corrections, source updates, or questions about this
            independent informational website.
          </p>
        </div>
      </section>
      <Section title="Responsible Person" tone="white">
        <dl className="grid gap-4 rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-700">
          <div>
            <dt className="font-semibold text-slate-950">Name</dt>
            <dd className="mt-1">{siteConfig.ownerName}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-950">Email</dt>
            <dd className="mt-1">
              {siteConfig.contactEmail ? (
                <a href={`mailto:${siteConfig.contactEmail}`} className="text-teal-700">
                  {siteConfig.contactEmail}
                </a>
              ) : (
                "Contact email is not configured yet."
              )}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-950">Country</dt>
            <dd className="mt-1">{siteConfig.country}</dd>
          </div>
        </dl>
      </Section>
      <Section title="Send a Message" tone="mint">
        <ContactForm email={siteConfig.contactEmail} />
      </Section>
    </>
  );
}
