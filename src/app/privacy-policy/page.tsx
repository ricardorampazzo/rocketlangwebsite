import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { analyticsConfigured, googleAdsConfigured } from "@/config/affiliate";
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
            : "Google Analytics is not configured. No Google Analytics script is loaded while its environment variables are empty."}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-700">
          The website uses Cloudflare Web Analytics, from its hosting provider, to count page views
          and measure how fast pages load. It does not set cookies or use local storage, and its
          reports are aggregate: pages, referrers, countries, browsers, devices and load times. It
          runs without the consent banner because it stores nothing on your device.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-700">
          When analytics or advertising measurement is configured, the website stores the consent
          preference in local storage. The click event does not intentionally collect personal
          information.
        </p>
      </Section>
      <Section title="Google Ads and Conversion Measurement" tone="mint">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          {googleAdsConfigured()
            ? "This website advertises on Google Ads and uses the Google tag (gtag.js) to measure conversions. The conversion that is measured is a click on a button that leads to the course provider's website."
            : "Google Ads conversion measurement is not configured. The Google Ads tag is not loaded while its environment variable is empty."}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-700">
          When it is configured, the tag runs with Google Consent Mode v2. Advertising storage,
          advertising user data, advertising personalization and analytics storage all start as
          denied. In that state the Google tag loads and can send limited, cookieless signals to
          Google, such as the fact that a button was clicked, the page address and general
          browser information, but it does not read or write advertising or analytics cookies. If
          you choose Accept in the consent banner, those four settings change to granted and
          Google may use cookies and advertising identifiers to attribute the click to an ad. If
          you choose Reject, they stay denied. You can change your choice at any time with the
          Cookie settings button.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-700">
          Data sent through the Google tag is processed by Google under its own privacy policy.
          This website does not receive information that identifies you from Google Ads.
        </p>
      </Section>
      <Section title="Campaign Parameters and Affiliate Links" tone="white">
        <p className="max-w-3xl text-sm leading-6 text-slate-700">
          If you arrive from an advertisement, the page address may contain campaign parameters:
          UTM parameters, a two-letter country code, a short campaign label and the click ID that
          Google Ads adds to ad clicks. The website keeps them in your browser&apos;s session
          storage until you close the tab. When affiliate links are active, they are added to the
          outbound link to ClickBank, the platform that processes Rocket Languages affiliate
          sales: a short tracking code built from the page language, country and campaign; the
          traffic source, campaign and ad content; the page section you used before leaving; and
          the Google Ads click ID. This lets a later sale be matched to the ad and campaign that
          led to it. None of these values contains your name, email address or other contact
          details.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-700">
          The ad click identifier is passed to ClickBank, the payment partner for these sales, to
          attribute sales and measure campaigns. When a sale reported by ClickBank carries that
          identifier, this website may upload the identifier, the time of the sale and the
          commission earned to Google Ads as an offline conversion, so the advertising account
          can tell which ads led to sales. ClickBank does not share the buyer&apos;s name or
          contact details for this purpose, and none are sent to Google Ads.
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
