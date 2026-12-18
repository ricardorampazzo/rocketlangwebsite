import {
  analyticsConfigured,
  getRocketRel,
  getRocketUrl,
  googleAdsConfigured,
  rocketConfig,
  trackingConfigured,
} from "@/config/rocket";

export const affiliateConfig = {
  affiliateMode: rocketConfig.affiliateMode,
  rocketDestinationUrl: rocketConfig.affiliateUrl,
  rocketOfficialUrl: rocketConfig.officialHomepage,
  gaId: rocketConfig.gaId,
  gtmId: rocketConfig.gtmId,
  googleAdsId: rocketConfig.googleAdsId,
};

export const affiliateDisclosure =
  "Some links on this website are affiliate links. We may earn a commission if you make a qualifying purchase through one of these links, at no additional cost to you.";

export const affiliateDisclosureShort =
  "Affiliate link: we may earn a commission at no extra cost to you.";

export const allowedCtaLabels = [
  "Try Rocket Languages Free",
  "Explore the Free Trial",
  "See Available Languages",
  "Check Current Courses and Pricing",
  "Visit the Provider's Website",
  "Review Current Course Options",
  "Explore the Rocket Languages Free Trial",
  "View Current Course Options",
  "Read the Official Refund Policy",
  "Check Current Pricing",
  "Start the Free Spanish Lessons",
  "Try Rocket Spanish Free",
  "Try Rocket French Free",
  "Try Rocket German Free",
  "See Rocket Spanish Levels and Pricing",
  "Start the Free French Lessons",
  "See Rocket French Levels and Pricing",
  "Start the Free German Lessons",
  "See Rocket German Levels and Pricing",
] as const;

export type AllowedCtaLabel = (typeof allowedCtaLabels)[number];

export function getRocketDestinationUrl() {
  return getRocketUrl("provider");
}

export function getExternalRel() {
  return getRocketRel("provider");
}
export { analyticsConfigured, googleAdsConfigured, trackingConfigured };
