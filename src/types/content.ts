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

/** A file in /public. width and height are the file's real pixel size, read from the file. */
export interface MediaImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface FeatureCard {
  title: string;
  /** One or two sentences, based only on facts already verified for the page. */
  description: string;
  image: MediaImage;
}

export interface LanguagePageMedia {
  video: {
    src: string;
    /** Lighter file for screens up to 767 px wide (854x480). */
    mobileSrc?: string;
    poster: string;
    caption: string;
    width: number;
    height: number;
    /**
     * Second where the course screens start. Before it the file has a title card, which the
     * player skips on start and on every loop. Leave out to play from 0.
     */
    startAt?: number;
    /** ISO 8601 duration of the actual file, e.g. "PT28S". */
    duration: string;
    /** ISO date the screens were recorded. */
    recordedAt: string;
  };
  /** Share image (og:image), JPEG 1200x630, made by `npm run posters`. */
  shareImage: MediaImage;
  /** Shown next to the levels and pricing table. */
  levelsImage: MediaImage;
  /** Shown in "How the course is organized". */
  dashboardImage: MediaImage;
  /** "What the course includes" cards, in display order. */
  features: FeatureCard[];
}

/** ✓ strong point, ~ depends or partial, ✗ weak point, "text" for a plain text cell. */
export type ComparisonLevel = "good" | "mixed" | "weak" | "text";

export interface ComparisonCell {
  level: ComparisonLevel;
  text: string;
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
    /** Where the affiliate button really goes, shown next to each main button. */
    destinationNote: string;
    /** "Updated December 2026 · Independent guide" */
    updatedLabel: string;
    sourceIds: string[];
  };
  inShort: {
    title: string;
    items: { label: string; text: string }[];
    links: { label: string; href: string }[];
  };
  paths: {
    title: string;
    introduction: string;
    items: LearningPath[];
    note: string;
    /** Compact table: one row per criterion, one cell per learning path (same order as items). */
    comparison: {
      caption: string;
      rows: { label: string; cells: ComparisonCell[] }[];
      legend: string;
    };
  };
  structured: {
    title: string;
    paragraphs: string[];
    points: { title: string; description: string }[];
    languageNote: string;
    caveat: string;
  };
  media: LanguagePageMedia;
  /**
   * The site owner's own first impressions of the course. Empty by default; when empty the
   * section is not rendered. Only the site owner writes this field.
   */
  firstImpressions: string;
  organization: {
    title: string;
    paragraphs: string[];
  };
  includes: {
    title: string;
    introduction: string;
    /** Course facts that the screenshots do not show (voices, trial, payment). */
    items: FactualItem[];
    screenshotCredit: string;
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

/** Short page for ad traffic only (/try-spanish, ...). Not indexed, not in the menu. */
export interface PresellPageContent {
  language: CourseLanguage;
  languageName: string;
  courseName: string;
  /** "/try-spanish" */
  path: string;
  /** The full guide for the same language, e.g. "/learn-spanish". */
  guidePath: string;
  /** Sent as `creative` on every affiliate link of the page, e.g. "try-spanish". */
  creative: string;
  verifiedAt: string;
  meta: { title: string; description: string };
  ogImage: MediaImage;
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    /** Where the affiliate button really goes. */
    destinationNote: string;
  };
  video: LanguagePageMedia["video"];
  reasons: { title: string; items: FeatureCard[] };
  steps: { title: string; items: string[] };
  priceLine: string;
  notFor: { title: string; items: string[] };
  faq: Required<FaqItem>[];
  finalCta: { title: string; paragraph: string };
  guideLink: { text: string; label: string };
  independentNotice: string;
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
