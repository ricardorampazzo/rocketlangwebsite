import Link from "next/link";
import { affiliateConfig, affiliateDisclosure, affiliateDisclosureShort } from "@/config/affiliate";
import { siteConfig } from "@/config/site";
import { rocketLanguagesContent } from "@/content/rocket-languages";

export function IndependenceNotice() {
  return (
    <aside className="rounded-lg border border-teal-200 bg-teal-50 p-4 text-sm leading-6 text-teal-950">
      {siteConfig.independenceNotice}
    </aside>
  );
}

export function IndependentNotice() {
  return (
    <aside className="rounded-lg border border-teal-200 bg-teal-50 p-4 text-sm font-medium leading-6 text-teal-950">
      {rocketLanguagesContent.independentNotice}
    </aside>
  );
}

export function AffiliateDisclosureNotice() {
  if (!affiliateConfig.affiliateMode) {
    return null;
  }

  return (
    <aside className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
      {affiliateDisclosure}
    </aside>
  );
}

/**
 * One short line placed directly under an affiliate button. The full independence notice and
 * the full disclosure stay at the end of the page and in the footer.
 */
export function CtaDisclosure({ className = "" }: { className?: string }) {
  if (!affiliateConfig.affiliateMode) {
    return null;
  }

  return (
    <p className={`max-w-xl text-xs leading-5 text-slate-600 ${className}`}>
      {affiliateDisclosureShort}{" "}
      <Link href="/affiliate-disclosure" className="font-semibold text-teal-800 underline">
        Disclosure
      </Link>
    </p>
  );
}
