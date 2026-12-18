export interface OfficialSource {
  id: string;
  title: string;
  url: string;
  verifiedAt: string;
  supports: string[];
}

export type ContentSource = Omit<OfficialSource, "id">;

export interface FactualItem {
  value?: string;
  title: string;
  description: string;
  sourceIds: string[];
  providerReported?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  sourceIds?: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContentSection {
  id: string;
  title: string;
  introduction?: string;
  paragraphs?: string[];
  items?: FactualItem[];
  note?: string;
  cta?: {
    label: string;
    variant: "free-trial" | "pricing" | "provider" | "refund";
    supportText?: string;
  };
}

export type CourseLanguage = "spanish" | "french" | "german";

export interface LearningPath {
  id: string;
  title: string;
  summary: string;
  pros: string[];
  cons: string[];
}

/**
 * Package figures are strings so an unconfirmed value can be left empty.
 * The page then shows the safe fallback message instead of a number.
 */
export interface CoursePackage {
  name: string;
  lessonHours: string;
  audioLessons: string;
  languageLessons: string;
  cultureLessons: string;
  practiceConversations: string;
  voicePhrases: string;
  listPrice: string;
  sourceIds: string[];
}

export interface LanguagePageContent {
  language: CourseLanguage;
  languageName: string;
  courseName: string;
  path: string;
  navLabel: string;
  meta: { title: string; description: string };
  verifiedAt: string;
  displayVerifiedAt: string;
  independentNotice: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    destinationNote: string;
    sourceIds: string[];
  };
  paths: {
    title: string;
    introduction: string;
    items: LearningPath[];
    note: string;
  };
  structured: {
    title: string;
    paragraphs: string[];
    points: { title: string; description: string }[];
    languageNote: string;
    caveat: string;
  };
  includes: {
    title: string;
    introduction: string;
    items: FactualItem[];
    rating?: FactualItem;
    ratingNote: string;
  };
  pricing: {
    title: string;
    introduction: string;
    packages: CoursePackage[];
    notes: string[];
    ctaSupportText: string;
    sourceIds: string[];
  };
  fit: {
    title: string;
    goodFitTitle: string;
    goodFit: string[];
    notFitTitle: string;
    notFit: string[];
    note: string;
  };
  faq: Required<FaqItem>[];
  finalCta: {
    title: string;
    paragraph: string;
    sourceIds: string[];
  };
  sourcesIntro: string;
  sources: OfficialSource[];
}

export interface RocketLanguagesContent {
  lastVerifiedAt: string;
  displayVerifiedAt: string;
  independentNotice: string;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    microcopy: string;
  };
  trustFacts: FactualItem[];
  trustFactsNote: string;
  quickSummary: {
    heading: string;
    rows: { label: string; value: string; sourceIds: string[] }[];
    footer: string;
  };
  sections: ContentSection[];
  languages: {
    title: string;
    introduction: string;
    threeLevelCourses: string[];
    levelOneCourses: string[];
    note: string;
    frameworkText: string;
    frameworkCaution: string;
    sourceIds: string[];
  };
  suitability: {
    title: string;
    intro: string;
    items: string[];
    note: string;
    sourceIds: string[];
  };
  considerations: FactualItem[];
  advantages: FactualItem[];
  limitations: FactualItem[];
  buyerChecklist: string[];
  faq: Required<FaqItem>[];
  sourcesIntro: string;
  sources: OfficialSource[];
}
