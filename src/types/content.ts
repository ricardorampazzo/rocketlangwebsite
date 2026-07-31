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
