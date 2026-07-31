import type { ContentSource, FaqItem } from "@/types/content";

export const rocketLanguagesContent: {
  lastVerifiedAt: string;
  officialUrl: string;
  availableLanguages: string[];
  learningFeatures: string[];
  supportedDevices: string[];
  pricingSummary: string;
  refundPolicySummary: string;
  sources: ContentSource[];
} = {
  lastVerifiedAt: "",
  officialUrl: "",
  availableLanguages: [],
  learningFeatures: [],
  supportedDevices: [],
  pricingSummary: "",
  refundPolicySummary: "",
  sources: [],
};

export const rocketOverviewSections = [
  {
    title: "Introduction",
    body:
      "This page is designed as an independent overview of Rocket Languages for readers who want to understand what to verify before choosing an online language-learning provider.",
  },
  {
    title: "General Platform Explanation",
    body:
      "Rocket Languages is discussed here as an online language-learning provider. Specific current product details should be confirmed directly through official provider materials before making a decision.",
  },
  {
    title: "Lesson Structure and Format",
    body:
      "Course structure, lesson sequence, speaking practice, review tools, and audio elements should be reviewed through current official information because these details may change over time.",
  },
  {
    title: "Study Resources",
    body:
      "Useful resources to verify include pronunciation practice, listening activities, grammar support, cultural notes, review tools, and progress features.",
  },
  {
    title: "Possible Positive Considerations",
    body:
      "Potential strengths should be tied to confirmed details such as lesson format, language availability, device access, pricing model, and support resources.",
  },
  {
    title: "Possible Limitations",
    body:
      "Potential limitations should be evaluated against your needs, including whether you require live classes, direct tutor feedback, a specific target language, or a particular payment model.",
  },
  {
    title: "Who It May Make Sense For",
    body:
      "It may be worth reviewing for learners who want an online course format and are willing to compare current provider details against their own study goals.",
  },
  {
    title: "Who It May Not Fit",
    body:
      "It may not be the right fit for learners who need verified live instruction, institution-specific credentials, or features that are not confirmed in current provider materials.",
  },
];

export const rocketFaqs: FaqItem[] = [
  {
    question: "Is this the official Rocket Languages website?",
    answer:
      "No. This is an independent informational website and is not the official Rocket Languages website.",
  },
  {
    question: "Are prices listed on this page?",
    answer:
      "No. Pricing can change and should be confirmed directly on the provider's website before purchase.",
  },
  {
    question: "Does this page claim personal experience with Rocket Languages?",
    answer:
      "No. This page avoids personal-experience claims and is structured around verifiable provider information.",
  },
  {
    question: "Where should current course options be confirmed?",
    answer:
      "Current course options, available languages, pricing, access details, and refund terms should be confirmed directly on the provider's website.",
  },
];
