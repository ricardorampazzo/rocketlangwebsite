import type { NavItem } from "@/types/content";

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Language Learning Guide",
  url: trimTrailingSlash(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  country: "Brazil",
  ownerName: "Ricardo Sanches",
  defaultTitle: "Language Learning Guide | Independent Online Course Guides",
  defaultDescription:
    "Independent editorial guides about online language-learning methods, course structure, pricing models, speaking practice, and provider considerations.",
  shareImage: "/language-learning-hero.png",
  currentYear: new Date().getFullYear(),
  independenceNotice:
    "Independent website notice: This website is independently operated and is not owned, managed, or endorsed by Rocket Languages.",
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
    title: "Find an Online Language-Learning Method That Fits Your Goals",
    description:
      "Independent guidance for comparing online language-learning programs, study formats, speaking practice, pricing models, and provider considerations.",
  },
  "/online-language-learning": {
    title: "How to Choose an Online Language-Learning Program",
    description:
      "A neutral guide to structured courses, apps, tutoring, audio lessons, independent study, pricing models, cancellation, and refund questions.",
  },
  "/rocket-languages-overview": {
    title: "Rocket Languages Overview: Features, Learning Format and Important Considerations",
    description:
      "An independent informational overview of Rocket Languages with safe fallbacks for details that should be confirmed directly on the provider website.",
  },
  "/how-we-evaluate": {
    title: "How We Evaluate Online Language-Learning Options",
    description:
      "The editorial method used to organize information about course structure, features, devices, pricing, limitations, and verification dates.",
  },
  "/about": {
    title: "About This Independent Language-Learning Guide",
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
