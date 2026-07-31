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
};

export type RocketCtaVariant = "free-trial" | "pricing" | "provider" | "refund";

export function getRocketUrl(variant: RocketCtaVariant) {
  if (rocketConfig.affiliateMode && rocketConfig.affiliateUrl) {
    return rocketConfig.affiliateUrl;
  }

  if (variant === "pricing") {
    return rocketConfig.officialPricingUrl;
  }

  if (variant === "refund") {
    return rocketConfig.officialRefundPolicyUrl;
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
