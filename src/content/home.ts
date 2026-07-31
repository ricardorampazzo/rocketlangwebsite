import { rocketLanguagesContent } from "@/content/rocket-languages";

export const homeContent = {
  metadata: {
    title: "Rocket Languages Guide: Course Features, Languages and Free Trial",
    description:
      "An independent guide to Rocket Languages, including its course structure, language options, pronunciation tools, apps, lifetime access, free trial and refund policy.",
  },
  hero: rocketLanguagesContent.hero,
  trustFactsTitle: "Key Facts Reported by Rocket Languages",
  trustFacts: rocketLanguagesContent.trustFacts,
  trustFactsNote: rocketLanguagesContent.trustFactsNote,
  primaryCtaSupport:
    "The provider offers a free trial with access to sample course content. No credit card is required on the official trial pages.",
  secondaryCtaSupport:
    "Course availability, levels, payment options and prices vary. Confirm current details directly with Rocket Languages.",
  finalCta: {
    title: "See Whether the Course Format Fits the Way You Want to Learn",
    text:
      "The free trial is the clearest way to inspect the lesson types, explore the interface and compare the available level with your current ability before making a purchase.",
    primaryCta: "Try Rocket Languages Free",
    secondaryCta: "Check Current Pricing",
  },
  faq: rocketLanguagesContent.faq.slice(0, 6),
};
