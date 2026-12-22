import { languagePages } from "@/content/languages";
import type { NavItem } from "@/types/content";

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Language Learning Guide",
  url: trimTrailingSlash(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  country: "Brazil",
  ownerName: "Ricardo Sanches",
  defaultTitle: "Language Course Guide: The Best Way to Learn a Language as an Adult",
  defaultDescription:
    "An independent guide to learning a language as an adult: apps, tutors, structured courses and self-study compared honestly, with detailed guides for Spanish and French.",
  /** Default share image (og:image), JPEG 1200x630. */
  shareImage: "/og-image.jpg",
  shareImageWidth: 1200,
  shareImageHeight: 630,
  currentYear: new Date().getFullYear(),
  independenceNotice:
    "Independent website notice: This website is independently operated and is not owned or managed by Rocket Languages.",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Learning Guide", href: "/online-language-learning" },
  { label: "Rocket Languages", href: "/rocket-languages-overview" },
  { label: "How We Evaluate", href: "/how-we-evaluate" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Language landing pages, shown as the "Languages" menu. Generated from src/content/languages. */
export const languageNavItems: NavItem[] = languagePages.map((page) => ({
  label: page.navLabel,
  href: page.path,
}));

/** Flat list of every primary page: used by the mobile menu, the footer and the sitemap. */
export const allNavItems: NavItem[] = [navItems[0], ...languageNavItems, ...navItems.slice(1)];

export const legalNavItems: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Editorial Policy", href: "/editorial-policy" },
];

export const routeMetadata: Record<string, { title: string; description: string }> = {
  ...Object.fromEntries(languagePages.map((page) => [page.path, page.meta])),
  "/": {
    title: "Language Course Guide: The Best Way to Learn a Language as an Adult",
    description:
      "An independent guide to learning a language as an adult: apps, tutors, structured courses and self-study compared honestly, with detailed guides for Spanish and French.",
  },
  "/online-language-learning": {
    title: "How to Choose an Online Language-Learning Program",
    description:
      "A neutral guide to structured courses, apps, tutoring, audio lessons, independent study, pricing models, cancellation, and refund questions.",
  },
  "/rocket-languages-overview": {
    title: "Rocket Languages Overview: Features, Languages, Free Trial and Pricing",
    description:
      "A factual, independent overview of Rocket Languages covering course structure, voice recognition, audio lessons, language options, mobile access, lifetime access, pricing and refunds.",
  },
  "/rocket-languages-review": {
    title: "Rocket Languages Overview: Features, Languages, Free Trial and Pricing",
    description:
      "A factual, independent overview of Rocket Languages covering course structure, voice recognition, audio lessons, language options, mobile access, lifetime access, pricing and refunds.",
  },
  "/how-we-evaluate": {
    title: "How We Evaluate Language-Learning Products",
    description:
      "How this website organizes verifiable product information, course structure, pronunciation tools, access, pricing transparency, trial details and limitations.",
  },
  "/about": {
    title: "About This Website",
    description:
      "Learn about Ricardo Sanches and the purpose of this independent informational website about online language-learning options.",
  },
  "/contact": {
    title: "Contact",
    description: "Contact Ricardo Sanches about editorial corrections, source updates, or website questions.",
  },
  "/editorial-policy": {
    title: "Editorial Policy",
    description: "Editorial standards for accuracy, independence, corrections, source verification, and limitations.",
  },
  "/affiliate-disclosure": {
    title: "Affiliate Disclosure",
    description: "How affiliate links may be used and how editorial independence is handled.",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description:
      "How this website handles contact information, technical browsing data, analytics, Google Ads conversion measurement, Consent Mode, cookies, and external links.",
  },
  "/terms-of-use": {
    title: "Terms of Use",
    description: "Terms for using this independent informational website.",
  },
};
