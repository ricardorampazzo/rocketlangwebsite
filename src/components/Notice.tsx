import { affiliateConfig, affiliateDisclosure } from "@/config/affiliate";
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
