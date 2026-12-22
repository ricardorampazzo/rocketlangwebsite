import type { AllowedCtaLabel } from "@/config/affiliate";
import { monthYear } from "@/content/languages/shared";
import type { LanguagePageContent, MediaImage, PresellPageContent } from "@/types/content";

/**
 * Everything a presell needs beyond the language guide it is built from. All course facts
 * (prices, trial, lesson formats, FAQ answers) come from that guide, which holds the
 * verified data and its sources.
 *
 * To add German: create `german.ts` next to this file with the German guide and its
 * screenshots, and add it to `index.ts`.
 */
export interface PresellInput {
  /** "/try-spanish" */
  path: string;
  cta: AllowedCtaLabel;
  meta: { title: string; description: string };
  /** Screenshot file names, taken from the guide's feature cards (real sizes and alt text). */
  screenshots: { speak: string; onTheGo: string; grammar: string };
}

function findScreenshot(guide: LanguagePageContent, src: string): MediaImage {
  const card = guide.media.features.find((feature) => feature.image.src === src);
  if (!card) {
    throw new Error(`Presell ${guide.path}: screenshot ${src} is not one of the guide's feature cards.`);
  }
  return card.image;
}

function faqAnswer(guide: LanguagePageContent, questionStart: string) {
  const item = guide.faq.find((entry) => entry.question.startsWith(questionStart));
  if (!item) {
    throw new Error(`Presell ${guide.path}: no FAQ entry starting with "${questionStart}".`);
  }
  return item;
}

export function buildPresellPage(guide: LanguagePageContent, input: PresellInput): PresellPageContent {
  const { languageName: lang, courseName: course } = guide;
  const startingPrice = guide.pricing.packages[0]?.listPrice;
  const creative = input.path.replace(/^\//, "");

  const card = faqAnswer(guide, "Do I need a credit card");
  const phone = faqAnswer(guide, "Does it work on a phone");
  const beginner = faqAnswer(guide, "Where should a complete beginner");

  return {
    language: guide.language,
    languageName: lang,
    courseName: course,
    path: input.path,
    guidePath: guide.path,
    creative,
    verifiedAt: guide.verifiedAt,
    meta: input.meta,
    ogImage: {
      src: guide.media.video.poster,
      alt: `${course} course tour`,
      width: guide.media.video.width,
      height: guide.media.video.height,
    },
    hero: {
      title: `Start Speaking ${lang} as an Adult, With a Course You Can Try Free`,
      subtitle: `${course} combines podcast-style audio lessons of about 20 minutes, role-play with voice recognition from the first lesson, and grammar explained in English.`,
      cta: input.cta,
      destinationNote: guide.hero.destinationNote,
    },
    video: guide.media.video,
    reasons: {
      title: `What ${course} Gives You`,
      items: [
        {
          title: "Speak from the first lesson",
          description:
            "Record each line of the conversation; voice recognition scores your pronunciation from lesson one.",
          image: findScreenshot(guide, input.screenshots.speak),
        },
        {
          title: "Learn on the go",
          description:
            "Audio lessons of about 20 minutes, with transcript, on iOS, Android and desktop.",
          image: findScreenshot(guide, input.screenshots.onTheGo),
        },
        {
          title: "Understand the grammar",
          description:
            "Language & Culture lessons explain grammar and pronunciation in English, step by step.",
          image: findScreenshot(guide, input.screenshots.grammar),
        },
      ],
    },
    steps: {
      title: "How the Free Trial Works",
      items: [
        "Click the button to open the Rocket Languages website.",
        `Choose ${lang} and sign up with your email. No credit card.`,
        "Try about 10% of the course, with no time limit.",
      ],
    },
    priceLine: startingPrice
      ? `If you decide to continue, the full course starts at ${startingPrice} as a one-time payment (list price, ${monthYear(guide.verifiedAt)}), with a 60-day guarantee from the provider.`
      : "If you decide to continue, check the current price on the provider's website. The provider lists a 60-day guarantee.",
    notFor: {
      title: "It is probably not for you if",
      items: [
        "You want something 100% free. The trial is free; the full course is paid.",
        "You need live lessons with a teacher. This is a self-paced course.",
      ],
    },
    faq: [
      { ...card, question: "Do I need a credit card?" },
      { ...phone, question: "Does it work on my phone?" },
      { ...beginner, question: "Where should a beginner start?" },
    ],
    finalCta: {
      title: "Hear the Lessons Before You Decide",
      paragraph: `The free trial covers about 10% of ${course}, needs no credit card and does not expire.`,
    },
    guideLink: {
      text: `Want the full comparison of ways to learn ${lang}?`,
      label: "Read our guide",
    },
    independentNotice: guide.independentNotice,
  };
}
