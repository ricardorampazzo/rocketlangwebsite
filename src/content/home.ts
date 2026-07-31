import type { FaqItem } from "@/types/content";

export const homeContent = {
  heroTitle: "Find an Online Language-Learning Method That Fits Your Goals",
  heroSubtitle:
    "Independent guides about course structure, study methods, speaking practice, pricing models, and other factors to consider before choosing an online language program.",
  sitePurpose:
    "This website organizes practical information about online language-learning options so readers can compare formats, questions, and tradeoffs before visiting a provider website.",
  learningMethods: [
    "Structured self-paced courses",
    "Practice apps for vocabulary and review",
    "Private lessons or live tutoring",
    "Audio lessons for listening and repetition",
    "Reading and writing practice",
    "Conversation practice with feedback",
  ],
  evaluationCriteria: [
    "Learning format and lesson structure",
    "Speaking and pronunciation practice",
    "Available languages and beginner support",
    "Device access and usability",
    "Pricing model, cancellation, and refund information",
    "Clear limitations and fit for different learners",
  ],
  choosingSteps: [
    "Start with your target language and current level.",
    "Decide whether you need structure, live practice, or independent flexibility.",
    "Confirm pricing, cancellation, and refund details directly with the provider.",
    "Look for realistic study expectations instead of guaranteed outcomes.",
  ],
};

export const homeFaqs: FaqItem[] = [
  {
    question: "Is this website operated by Rocket Languages?",
    answer:
      "No. This is an independently operated informational website and is not owned, managed, or endorsed by Rocket Languages.",
  },
  {
    question: "Does this website guarantee language-learning results?",
    answer:
      "No. Learning outcomes depend on many factors, including prior experience, study consistency, practice quality, and the course format.",
  },
  {
    question: "Why are some product details not listed?",
    answer:
      "When a detail has not been confirmed from a reliable source, this website avoids publishing it and asks readers to confirm current details directly with the provider.",
  },
  {
    question: "Can pricing and course details change?",
    answer:
      "Yes. Provider information, pricing, features, cancellation terms, and refund policies can change. Current details should be checked on the provider's website.",
  },
];
