import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IndependenceNotice } from "@/components/Notice";
import { Section } from "@/components/Section";
import { siteConfig } from "@/config/site";
import { metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/about");

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs current="About" />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
            About
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            About {siteConfig.name}
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            Ricardo Sanches is a technology professional with extensive experience in software
            development, web applications, digital products, technical integrations, and online
            platforms. This website was created to organize and explain information about online
            language-learning options in a clear and accessible way.
          </p>
          <p className="mt-5 text-lg leading-8 text-slate-700">
            The website is independently operated and is not the official website of any
            language-learning provider mentioned in its content.
          </p>
        </div>
      </section>
      <Section title="Independence" tone="white">
        <IndependenceNotice />
      </Section>
    </>
  );
}
