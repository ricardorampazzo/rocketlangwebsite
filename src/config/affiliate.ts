export const affiliateConfig = {
  affiliateMode: process.env.NEXT_PUBLIC_AFFILIATE_MODE === "true",
  rocketDestinationUrl: process.env.NEXT_PUBLIC_ROCKET_DESTINATION_URL || "",
  rocketOfficialUrl: process.env.NEXT_PUBLIC_ROCKET_OFFICIAL_URL || "",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
};

export const affiliateDisclosure =
  "Affiliate disclosure: We may earn a commission if you make a purchase through links on this page, at no additional cost to you.";

export const safeMissingDetailsMessage =
  "Current details should be confirmed directly on the provider's website.";

export const allowedCtaLabels = [
  "View Current Course Options",
  "Check Current Pricing",
  "Visit the Provider's Website",
  "See Available Languages",
] as const;

export type AllowedCtaLabel = (typeof allowedCtaLabels)[number];

export function getRocketDestinationUrl() {
  if (affiliateConfig.affiliateMode) {
    return affiliateConfig.rocketDestinationUrl;
  }

  return affiliateConfig.rocketOfficialUrl || affiliateConfig.rocketDestinationUrl;
}

export function getExternalRel() {
  return affiliateConfig.affiliateMode
    ? "sponsored nofollow noopener"
    : "nofollow noopener";
}

export function analyticsConfigured() {
  return Boolean(affiliateConfig.gaId || affiliateConfig.gtmId);
}
