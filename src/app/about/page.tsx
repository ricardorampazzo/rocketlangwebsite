import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { aboutContent } from "@/content/about";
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
            {aboutContent.title}
          </h1>
          <div className="mt-6 grid gap-5 text-lg leading-8 text-slate-700">
            {aboutContent.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <Section title="Editorial Purpose" tone="white">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          Product pages are built from identified sources, display verification dates and avoid
          presenting the website as the official property of any provider mentioned.
        </p>
      </Section>
    </>
  );
}
