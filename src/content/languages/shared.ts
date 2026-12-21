import type { AllowedCtaLabel } from "@/config/affiliate";
import { languageLinks } from "@/config/rocket";
import type {
  ComparisonCell,
  CourseLanguage,
  CoursePackage,
  FactualItem,
  LanguagePageContent,
  LanguagePageMedia,
  LearningPath,
} from "@/types/content";

/**
 * Everything a language file has to provide. The sections that are the same for every
 * language (the comparison of learning paths, the common course facts, the FAQ) are added by
 * buildLanguagePage below.
 *
 * To add a language: create `<language>.ts` next to this file, call buildLanguagePage with the
 * facts verified for that course, and add the result to the list in `index.ts`.
 */
export interface LanguagePageInput {
  language: CourseLanguage;
  /** "Spanish" */
  languageName: string;
  /** "Rocket Spanish" */
  courseName: string;
  /** "/learn-spanish" */
  path: string;
  /** ISO date on which every fact in the file was checked against the official pages. */
  verifiedAt: string;
  /** The same date, written out: "December 18, 2026". */
  displayVerifiedAt: string;
  meta: { title: string; description: string };
  hero: { title: string; subtitle: string };
  primaryCta: AllowedCtaLabel;
  secondaryCta: AllowedCtaLabel;
  /** What adult English speakers usually find easy and hard in this language. */
  languageNote: string;
  /** Course fact about the voices used in the recordings. */
  voices: { title: string; description: string };
  /** Rating shown on the official course page. Leave both empty if not confirmed. */
  rating: { score: string; reviewCount: string };
  /** Package figures from the official pages. Leave a field empty if not confirmed. */
  packages: Omit<CoursePackage, "sourceIds">[];
  /**
   * Video and screenshots from /public. Use the files' real pixel sizes. Feature card
   * descriptions may only restate facts already verified on this page.
   */
  media: LanguagePageMedia;
  /**
   * Reserved for the site owner's own first impressions. Leave it empty: an empty string
   * hides the section.
   */
  firstImpressions?: string;
}

const COURSE = "course";
const PRICING = "pricing";
const BOTH = [COURSE, PRICING];

export function learningPaths(languageName: string): LearningPath[] {
  return [
    {
      id: "gamified-app",
      title: "Gamified apps",
      summary:
        "Short, game-like exercises on your phone: matching words, filling gaps, keeping a daily streak.",
      pros: [
        "Free or low-cost to start",
        "Five-minute sessions make a daily habit easy to keep",
        "Good for picking up basic vocabulary and recognizing common phrases",
      ],
      cons: [
        "Most of the practice is tapping and recognizing, not speaking",
        "Grammar is usually shown by example rather than explained",
        "A long streak can feel like progress without preparing you for a real conversation",
      ],
    },
    {
      id: "tutor",
      title: "Private tutor or live classes",
      summary: `Scheduled lessons with a ${languageName} teacher, one-to-one or in a small group, in person or by video.`,
      pros: [
        "Real conversation with immediate correction",
        "Lessons can adapt to your goals, pace and mistakes",
        "A fixed appointment keeps you accountable",
      ],
      cons: [
        "The highest ongoing cost of the four options",
        "You study when the teacher is available, not when you are",
        "Quality depends heavily on the individual teacher, and there may be little structure between sessions",
      ],
    },
    {
      id: "structured-course",
      title: "Structured self-paced course",
      summary:
        "A complete course with lessons in a planned order, combining audio, speaking practice and grammar explanations.",
      pros: [
        "Lessons build on each other, so you always know what to study next",
        "Listening, speaking and grammar are taught together",
        "You study at any hour and can repeat a lesson as often as you need",
      ],
      cons: [
        "Costs more upfront than a free app",
        "No live person to answer questions or hold a spontaneous conversation",
        "It only works if you keep showing up without a teacher expecting you",
      ],
    },
    {
      id: "self-study",
      title: "Self-study with videos, books and podcasts",
      summary: `Building your own program from free videos, textbooks, podcasts and ${languageName}-language media.`,
      pros: [
        "Free or very cheap",
        "An enormous range of material, including topics you actually care about",
        "Complete freedom over what and when you study",
      ],
      cons: [
        "You have to design the sequence yourself, and beginners rarely know what comes next",
        "Nobody checks your pronunciation or corrects your mistakes",
        "Gaps build up unnoticed, and many learners stall after the first weeks",
      ],
    },
  ];
}

/** Section anchors used by the "In short" links. */
export const SECTION_IDS = {
  pricing: "levels-and-pricing",
  fit: "who-it-suits",
  faq: "faq",
} as const;

const cell = (level: ComparisonCell["level"], text: string): ComparisonCell => ({ level, text });

/**
 * Compact version of learningPaths(): same order of columns (gamified apps, tutor, structured
 * course, self-study). Every cell restates a pro or con from the detailed list.
 */
export function comparisonRows(): { label: string; cells: ComparisonCell[] }[] {
  return [
    {
      label: "Cost",
      cells: [
        cell("good", "Free or low cost"),
        cell("weak", "Highest ongoing cost"),
        cell("mixed", "Paid upfront"),
        cell("good", "Free or very cheap"),
      ],
    },
    {
      label: "Speaking practice",
      cells: [
        cell("weak", "Mostly tapping, little speaking"),
        cell("good", "Live conversation with correction"),
        cell("mixed", "Speak aloud from the start, no live partner"),
        cell("weak", "No one checks your pronunciation"),
      ],
    },
    {
      label: "Structure",
      cells: [
        cell("mixed", "Set path, grammar shown by example"),
        cell("mixed", "Depends on the teacher"),
        cell("good", "Planned order, grammar explained"),
        cell("weak", "You design the sequence"),
      ],
    },
    {
      label: "Flexibility",
      cells: [
        cell("good", "Five minutes, any time"),
        cell("weak", "When the teacher is available"),
        cell("good", "Any hour, repeat lessons freely"),
        cell("good", "Complete freedom"),
      ],
    },
    {
      label: "Best for",
      cells: [
        cell("text", "A daily habit and basic vocabulary"),
        cell("text", "Conversation with feedback, if the budget allows"),
        cell("text", "A guided path from the basics on your own schedule"),
        cell("text", "Self-directed learners who know what to study next"),
      ],
    },
  ];
}

/** "2026-12-18" -> "December 2026" */
export function monthYear(isoDate: string) {
  const [year, month] = isoDate.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${months[month - 1]} ${year}`;
}

export function buildLanguagePage(input: LanguagePageInput): LanguagePageContent {
  const { languageName: lang, courseName: course, displayVerifiedAt: checked } = input;
  const links = languageLinks[input.language];

  // Audio lessons, Role Playing, voice recognition and the Language & Culture lessons are
  // covered by the screenshot cards in input.media.features. These are the facts that the
  // screenshots do not show.
  const includedItems: FactualItem[] = [
    { ...input.voices, sourceIds: [COURSE] },
    {
      title: "A free trial without a card",
      description:
        "The free trial covers about 10% of the course. It does not ask for a credit card and has no expiry date.",
      sourceIds: BOTH,
    },
    {
      title: "Pay once, keep access",
      description:
        "The course is sold as a one-time payment with lifetime access. A six-month payment plan is also offered, and the provider lists a 60-day guarantee.",
      sourceIds: BOTH,
    },
  ];

  const rating: FactualItem | undefined =
    input.rating.score && input.rating.reviewCount
      ? {
          value: `${input.rating.score}/5`,
          title: "Average rating shown by the provider",
          description: `The official ${course} page displays an average rating of ${input.rating.score} out of 5, based on ${input.rating.reviewCount} ${course} reviews.`,
          sourceIds: [COURSE],
          providerReported: true,
        }
      : undefined;

  return {
    language: input.language,
    languageName: lang,
    courseName: course,
    path: input.path,
    navLabel: `Learn ${lang}`,
    meta: input.meta,
    verifiedAt: input.verifiedAt,
    displayVerifiedAt: checked,
    independentNotice: `Independent website notice: This website is independently operated and is not owned or managed by Rocket Languages. Course details on this page come from the provider's official website and were last checked on ${checked}.`,
    hero: {
      eyebrow: "Independent guide for adult learners",
      title: input.hero.title,
      subtitle: input.hero.subtitle,
      primaryCta: input.primaryCta,
      secondaryCta: input.secondaryCta,
      // The affiliate link opens the Rocket Languages home page, not the course for this
      // language. Never promise a direct link to the course.
      destinationNote: `Opens the Rocket Languages website. Choose ${lang} there to start the free lessons: email sign-up, no credit card.`,
      updatedLabel: `Updated ${monthYear(input.verifiedAt)} · Independent guide`,
      sourceIds: BOTH,
    },
    inShort: {
      title: "In short",
      items: [
        {
          label: "Who it suits",
          text: `Adults who want a structured, self-paced course to start speaking and understanding ${lang}. Not a fit if you need live lessons or an official certificate.`,
        },
        {
          label: "Free trial",
          text: "About 10% of the course, with no credit card and no expiry date. You sign up with an email address.",
        },
        {
          label: "Price",
          text: input.packages[0]?.listPrice
            ? `From ${input.packages[0].listPrice} for Level 1, paid once, with lifetime access.`
            : "See the official pricing page for current prices.",
        },
      ],
      links: [
        { label: "Prices", href: `#${SECTION_IDS.pricing}` },
        { label: "Who it suits", href: `#${SECTION_IDS.fit}` },
        { label: "FAQ", href: `#${SECTION_IDS.faq}` },
      ],
    },
    paths: {
      title: `Four Ways to Learn ${lang}, Compared Honestly`,
      introduction:
        "Most adults end up using one of these four approaches, or a mix of them. None of them is wrong. They suit different goals, budgets and schedules.",
      items: learningPaths(lang),
      note: "These are general descriptions of each approach, not reviews of any particular product.",
      comparison: {
        caption: `Four ways to learn ${lang} compared by cost, speaking practice, structure and flexibility`,
        rows: comparisonRows(),
        legend: "✓ strong point · ~ partly, or depends · ✗ weak point",
      },
    },
    structured: {
      title: "Why a Structured Course Tends to Work Better If Your Goal Is Conversation",
      paragraphs: [
        "Holding a conversation asks for several skills at once. You have to catch what was said, find the words, put them in a workable order and say them clearly enough to be understood. Practicing only one of those skills leaves the others behind.",
        "A structured course is designed to move those skills forward together. Each lesson assumes what the previous one taught, so new words and grammar arrive when you already have somewhere to put them. You hear complete exchanges, say the lines out loud and get an explanation of why the sentence is built the way it is.",
        "This matters more for adults than for children. Adults rarely have hours of daily immersion, but they are good at using explanations and deliberate practice to make limited study time count.",
      ],
      points: [
        {
          title: "A planned order",
          description:
            "You do not spend your study time deciding what to study. The next lesson is already chosen, and it builds on the last one.",
        },
        {
          title: "Speaking from the start",
          description:
            "Saying full sentences aloud early, and hearing how close you were, is what turns recognition into something you can use.",
        },
        {
          title: "Explanations you can follow",
          description:
            "A rule explained once in plain English often saves weeks of guessing a pattern from examples.",
        },
      ],
      languageNote: input.languageNote,
      caveat: `No course can guarantee fluency or a timeline. How far you get depends on how often you study and how much you practice speaking. Many learners use a structured course as the backbone and add a tutor, a conversation partner or ${lang}-language shows and music along the way.`,
    },
    media: input.media,
    firstImpressions: input.firstImpressions ?? "",
    organization: {
      title: "How the Course Is Organized",
      paragraphs: [
        `${course} is split into three levels, and each level into modules. In the member area, Level 1 opens with an Intro Module that lets you try every lesson type, followed by numbered modules, a Survival Kit and a Benchmark Test.`,
        "Each module groups Audio lessons and Language & Culture lessons. Every lesson comes with the same set of practice tools beside it: flashcards, listening, writing, speaking and a quiz.",
      ],
    },
    includes: {
      title: `What the ${course} Course Includes`,
      introduction: `${course} is a structured, self-paced course from Rocket Languages. The screenshots below were taken in a member account; the descriptions come from the provider's official pages, checked on ${checked}.`,
      items: includedItems,
      screenshotCredit: "Screenshots: Rocket Languages member area, December 2026.",
      rating,
      ratingNote:
        "This rating is published by Rocket Languages. It was not collected or verified by this website.",
    },
    pricing: {
      title: `${course} Levels and List Prices`,
      introduction: `${course} is sold in three packages. Each one is a single purchase with lifetime access, not a subscription.`,
      packages: input.packages.map((item) => ({ ...item, sourceIds: [PRICING] })),
      notes: [
        `List prices in US dollars, as shown on the official ${course} pricing page on ${checked}.`,
        "Prices and promotions change. Confirm the current price on the provider's website before you buy.",
        "A six-month payment plan is offered as an alternative to paying once.",
      ],
      ctaSupportText:
        "You do not have to pick a level first. The free trial lets you hear the lessons before you decide.",
      sourceIds: BOTH,
    },
    fit: {
      title: `Who ${course} Suits, and Who Should Look Elsewhere`,
      goodFitTitle: "It is likely a good fit if",
      goodFit: [
        "You want a planned route from the basics upward instead of assembling lessons yourself.",
        "Your main goal is to speak and understand, and you are willing to say things out loud.",
        "You like grammar explained in English rather than left to guesswork.",
        "You would rather pay once than keep a monthly subscription running.",
        "You study on your own schedule, on a phone or a computer.",
      ],
      notFitTitle: "It is probably not for you if",
      notFit: [
        "You want something completely free. The trial is free, but the full course is a paid product.",
        "You need live lessons with a teacher. This is a self-paced course built around recorded lessons and practice tools.",
        "You need an official language certificate. For a recognized exam credential, choose a program designed for that specific exam.",
        "You only want a few minutes of casual, game-style practice a day.",
      ],
      note: "This describes the course format. It is not a promise of a specific learning result.",
    },
    faq: [
      {
        question: `Is the ${course} free trial really free?`,
        answer: `Yes. According to the provider, the trial gives access to about 10% of the course and has no expiry date. You sign up with an email address.`,
        sourceIds: BOTH,
      },
      {
        question: "Do I need a credit card to start the trial?",
        answer:
          "No. The official pages state that the free trial does not require a credit card.",
        sourceIds: BOTH,
      },
      {
        question: "Is there a guarantee if I buy the course?",
        answer:
          "Rocket Languages lists a 60-day guarantee on its courses. Read the provider's current refund terms before buying to see exactly what is covered.",
        sourceIds: BOTH,
      },
      {
        question: `Where should a complete beginner in ${lang} start?`,
        answer: `Start with Level 1 and use the free trial to hear the lesson style first. The provider describes the Language & Culture lessons as aligned with CEFR levels A1 to B2. The course is also sold as Levels 1 & 2 and Levels 1, 2 & 3 packages.`,
        sourceIds: BOTH,
      },
      {
        question: "Does it work on a phone?",
        answer:
          "Yes. The provider states that the audio lessons are available on iOS, Android and desktop.",
        sourceIds: BOTH,
      },
      {
        question: "Is it a subscription, or do I keep access?",
        answer:
          "It is a one-time payment with lifetime access. A six-month payment plan is also available if you prefer to spread the cost.",
        sourceIds: BOTH,
      },
    ],
    finalCta: {
      title: "The Simplest Next Step: Try the Free Lessons",
      paragraph: `The free trial is the most reliable way to judge whether the lesson style suits you. It covers about 10% of the ${course} course, needs no credit card and does not expire.`,
      sourceIds: BOTH,
    },
    sourcesIntro: `The course details on this page were checked against the following official Rocket Languages pages on ${checked}.`,
    sources: [
      {
        id: COURSE,
        title: `${course} Official Course Page`,
        url: links.officialCourseUrl,
        verifiedAt: input.verifiedAt,
        supports: [
          "free-trial scope, no credit card and no expiry",
          "audio lesson format, length and devices",
          "Role Playing and voice recognition",
          "Language & Culture lessons and CEFR alignment",
          "native-speaker voices and etiquette tips",
          `the ${course} rating and review count`,
        ],
      },
      {
        id: PRICING,
        title: `${course} Official Pricing Page`,
        url: links.officialPricingUrl,
        verifiedAt: input.verifiedAt,
        supports: [
          "the three packages and their list prices",
          "lesson time and lesson counts per package",
          "one-time payment with lifetime access",
          "six-month payment plan",
          "60-day guarantee",
        ],
      },
    ],
  };
}
