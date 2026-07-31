import { analyticsConfigured, getRocketRel, getRocketUrl, rocketConfig } from "@/config/rocket";

export const affiliateConfig = {
  affiliateMode: rocketConfig.affiliateMode,
  rocketDestinationUrl: rocketConfig.affiliateUrl,
  rocketOfficialUrl: rocketConfig.officialHomepage,
  gaId: rocketConfig.gaId,
  gtmId: rocketConfig.gtmId,
};

export const affiliateDisclosure =
  "Some links on this website are affiliate links. We may earn a commission if you make a qualifying purchase through one of these links, at no additional cost to you.";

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
] as const;

export type AllowedCtaLabel = (typeof allowedCtaLabels)[number];

export function getRocketDestinationUrl() {
  return getRocketUrl("provider");
}

export function getExternalRel() {
  return getRocketRel("provider");
}
export { analyticsConfigured };
