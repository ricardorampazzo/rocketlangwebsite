export interface ContentSource {
  title: string;
  url: string;
  verifiedAt: string;
  supports: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
}
