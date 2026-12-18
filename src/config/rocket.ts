import type { CourseLanguage } from "@/types/content";

export const OFFICIAL_ROCKET_SOURCES = {
  homepage: "https://www.rocketlanguages.com/",
  help: "https://www.rocketlanguages.com/help",
  pricing: "https://www.rocketlanguages.com/pricing",
  refundPolicy: "https://www.rocketlanguages.com/refund-policy",
  about: "https://www.rocketlanguages.com/aboutus",
  reviews: "https://www.rocketlanguages.com/reviews",
  terms: "https://www.rocketlanguages.com/terms",
  partnerProgram: "https://www.rocketlanguages.com/partner-program",
};

export const rocketConfig = {
  affiliateMode: process.env.NEXT_PUBLIC_AFFILIATE_MODE === "true",
  officialHomepage:
    process.env.NEXT_PUBLIC_ROCKET_OFFICIAL_URL || OFFICIAL_ROCKET_SOURCES.homepage,
  officialPricingUrl:
    process.env.NEXT_PUBLIC_ROCKET_PRICING_URL || OFFICIAL_ROCKET_SOURCES.pricing,
  officialFreeTrialUrl:
    process.env.NEXT_PUBLIC_ROCKET_FREE_TRIAL_URL || OFFICIAL_ROCKET_SOURCES.homepage,
  officialRefundPolicyUrl: OFFICIAL_ROCKET_SOURCES.refundPolicy,
  affiliateUrl: process.env.NEXT_PUBLIC_ROCKET_AFFILIATE_URL || "",
  lastVerifiedAt: "2026-07-31",
  displayVerifiedAt: "July 31, 2026",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
  googleAdsCtaLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CTA_LABEL || "",
};

/**
 * Per-language link settings.
 * - tidCode: language part of the ClickBank tracking ID (tid).
 * - affiliateUrl: language-specific affiliate link; falls back to the generic one when empty.
 * - official*Url: used only while affiliate mode is off or no affiliate link is configured.
 *
 * The env vars must be referenced by their full literal name so Next.js can inline them.
 */
export const languageLinks: Record<
  CourseLanguage,
  { tidCode: string; affiliateUrl: string; officialCourseUrl: string; officialPricingUrl: string }
> = {
  spanish: {
    tidCode: "es",
    affiliateUrl: process.env.NEXT_PUBLIC_ROCKET_AFFILIATE_URL_SPANISH || "",
    officialCourseUrl: "https://www.rocketlanguages.com/spanish",
    officialPricingUrl: "https://www.rocketlanguages.com/pricing?language=spanish",
  },
  french: {
    tidCode: "fr",
    affiliateUrl: process.env.NEXT_PUBLIC_ROCKET_AFFILIATE_URL_FRENCH || "",
    officialCourseUrl: "https://www.rocketlanguages.com/french",
    officialPricingUrl: "https://www.rocketlanguages.com/pricing?language=french",
  },
  // German has no landing page yet. These two official URLs follow the same pattern as the
  // Spanish and French ones and must be opened and checked when the German page is added.
  german: {
    tidCode: "de",
    affiliateUrl: process.env.NEXT_PUBLIC_ROCKET_AFFILIATE_URL_GERMAN || "",
    officialCourseUrl: "https://www.rocketlanguages.com/german",
    officialPricingUrl: "https://www.rocketlanguages.com/pricing?language=german",
  },
};

export type RocketCtaVariant = "free-trial" | "pricing" | "provider" | "refund";

/** Affiliate link for a CTA, or "" when the CTA should point to an official page. */
export function getAffiliateUrl(variant: RocketCtaVariant, language?: CourseLanguage) {
  // The refund-policy CTA always opens the official policy, never an affiliate link.
  if (!rocketConfig.affiliateMode || variant === "refund") {
    return "";
  }

  return (language && languageLinks[language].affiliateUrl) || rocketConfig.affiliateUrl;
}

export function getRocketUrl(variant: RocketCtaVariant, language?: CourseLanguage) {
  if (variant === "refund") {
    return rocketConfig.officialRefundPolicyUrl;
  }

  const affiliateUrl = getAffiliateUrl(variant, language);
  if (affiliateUrl) {
    return affiliateUrl;
  }

  if (language) {
    return variant === "pricing"
      ? languageLinks[language].officialPricingUrl
      : languageLinks[language].officialCourseUrl;
  }

  if (variant === "pricing") {
    return rocketConfig.officialPricingUrl;
  }

  if (variant === "free-trial") {
    return rocketConfig.officialFreeTrialUrl;
  }

  return rocketConfig.officialHomepage;
}

export function getRocketRel(variant: RocketCtaVariant) {
  if (rocketConfig.affiliateMode && variant !== "refund") {
    return "sponsored nofollow noopener";
  }

  return "noopener noreferrer";
}

export function analyticsConfigured() {
  return Boolean(rocketConfig.gaId || rocketConfig.gtmId);
}

export function googleAdsConfigured() {
  return Boolean(rocketConfig.googleAdsId);
}

/** True when any Google tag (Analytics, Tag Manager or Ads) is configured. */
export function trackingConfigured() {
  return analyticsConfigured() || googleAdsConfigured();
}

/** `send_to` value for the Google Ads CTA-click conversion, or "" when not configured. */
export function getAdsConversionTarget() {
  if (!rocketConfig.googleAdsId || !rocketConfig.googleAdsCtaLabel) {
    return "";
  }

  return `${rocketConfig.googleAdsId}/${rocketConfig.googleAdsCtaLabel}`;
}
