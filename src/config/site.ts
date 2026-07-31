import type { NavItem } from "@/types/content";

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Language Learning Guide",
  url: trimTrailingSlash(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  country: "Brazil",
  ownerName: "Ricardo Sanches",
  defaultTitle: "Rocket Languages Guide: Course Features, Languages and Free Trial",
  defaultDescription:
    "An independent guide to Rocket Languages, including its course structure, language options, pronunciation tools, apps, lifetime access, free trial and refund policy.",
  shareImage: "/language-learning-hero.png",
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

export const legalNavItems: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Editorial Policy", href: "/editorial-policy" },
];

export const routeMetadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Rocket Languages Guide: Course Features, Languages and Free Trial",
    description:
      "An independent guide to Rocket Languages, including its course structure, language options, pronunciation tools, apps, lifetime access, free trial and refund policy.",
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
    description: "How this website handles contact information, technical browsing data, optional analytics, cookies, and external links.",
  },
  "/terms-of-use": {
    title: "Terms of Use",
    description: "Terms for using this independent informational website.",
  },
};
