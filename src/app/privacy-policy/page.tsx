import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { analyticsConfigured } from "@/config/affiliate";
import { siteConfig } from "@/config/site";
import { metadataFor } from "@/lib/metadata";

export const metadata: Metadata = metadataFor("/privacy-policy");

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs current="Privacy Policy" />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
            Privacy
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            This policy describes the information handled by this independent website based on its
            current implementation.
          </p>
        </div>
      </section>
      <Section title="Contact Information" tone="white">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          If you send a message through the contact page, the website opens your email application
          using a mailto link. The message is sent through your email provider and is not stored in an
          website database.
        </p>
      </Section>
      <Section title="Technical Browsing Data" tone="mint">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          Hosting providers may process standard technical data such as IP address, browser, device
          information, requested pages, and timestamps for security, delivery, and operational
          purposes.
        </p>
      </Section>
      <Section title="Analytics and Cookies" tone="white">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          {analyticsConfigured()
            ? "Optional analytics can be enabled only after the visitor accepts the consent banner. The visitor can reject analytics or reopen cookie settings later."
            : "Analytics is not configured. No analytics scripts are loaded while analytics environment variables are empty."}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-700">
          When analytics is configured, the website may store the consent preference in
          local storage and preserve UTM parameters for the browsing session. The click event does
          not intentionally collect personal information.
        </p>
      </Section>
      <Section title="External Links" tone="mint">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          This website links to external provider websites. External websites have their own
          policies and practices, and readers should review those policies directly.
        </p>
      </Section>
      <Section title="Requests" tone="white">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          Privacy or correction requests can be sent through the contact page. The configured
          contact owner is {siteConfig.ownerName}.
        </p>
      </Section>
    </>
  );
}
