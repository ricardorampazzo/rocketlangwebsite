import { buildLanguagePage } from "@/content/languages/shared";

// Every figure below was checked against the official Rocket Spanish course and pricing
// pages on 2026-12-18. Do not add a number without a source; leave the field empty instead.
export const spanishPage = buildLanguagePage({
  language: "spanish",
  languageName: "Spanish",
  courseName: "Rocket Spanish",
  path: "/learn-spanish",
  verifiedAt: "2026-12-18",
  displayVerifiedAt: "December 18, 2026",
  meta: {
    title: "The Best Way to Learn Spanish as an Adult (2026 Guide)",
    description:
      "Compare apps, tutors, structured courses and self-study for learning Spanish online as an adult, then see Rocket Spanish levels, list prices and the free trial.",
  },
  hero: {
    title: "The Best Way to Learn Spanish as an Adult",
    subtitle:
      "There is no single best method, only the best fit for your goal. This guide compares the four main ways adults learn Spanish online and shows where a structured course with beginner lessons makes the most sense.",
  },
  primaryCta: "Try Rocket Spanish Free",
  secondaryCta: "See Rocket Spanish Levels and Pricing",
  languageNote:
    "Spanish is one of the more approachable languages for English speakers: the spelling is consistent and a lot of the vocabulary looks familiar. What usually slows adults down is the verb endings, the two different verbs for \"to be\" and keeping up with speech at natural speed. Those are hard to absorb from word-matching exercises alone, and easier with guided listening and speaking practice.",
  voices: {
    title: "Latin American native speakers",
    description:
      "The recordings use native voices from Latin America, and the lessons include tips on local etiquette.",
  },
  rating: { score: "4.6", reviewCount: "1,332" },
  packages: [
    {
      name: "Level 1",
      lessonHours: "138",
      audioLessons: "31",
      languageLessons: "33",
      cultureLessons: "33",
      practiceConversations: "30",
      voicePhrases: "3,074",
      listPrice: "$149.95",
    },
    {
      name: "Levels 1 & 2",
      lessonHours: "260",
      audioLessons: "59",
      languageLessons: "61",
      cultureLessons: "61",
      practiceConversations: "58",
      voicePhrases: "6,918",
      listPrice: "$299.90",
    },
    {
      name: "Levels 1, 2 & 3",
      lessonHours: "382",
      audioLessons: "87",
      languageLessons: "89",
      cultureLessons: "89",
      practiceConversations: "86",
      voicePhrases: "11,327",
      listPrice: "$449.85",
    },
  ],
  media: {
    // Sizes read from the files on 2026-12-18. Do not edit or recompress the files.
    video: {
      src: "/videos/rocket-spanish-tour.mp4",
      mobileSrc: "/videos/rocket-spanish-tour-480.mp4",
      // Real course screen on the navy background, made by `npm run posters`.
      poster: "/videos/rocket-spanish-tour-poster.webp",
      caption:
        "A 30-second look inside Rocket Spanish Level 1. Screens recorded from a member account, December 2026.",
      width: 1280,
      height: 720,
      // The title card runs 0-3 s and fades out by 3.75 s in both files (full and 480).
      startAt: 4,
      duration: "PT28S",
      recordedAt: "2026-12-18",
    },
    shareImage: {
      src: "/og/learn-spanish.jpg",
      alt: "Rocket Spanish Role Playing screen from the course",
      width: 1200,
      height: 630,
    },
    levelsImage: {
      src: "/screenshots/es-01-levels.webp",
      alt: "Rocket Spanish course levels: beginner, intermediate and advanced",
      width: 1040,
      height: 726,
    },
    dashboardImage: {
      src: "/screenshots/es-02-dashboard.webp",
      alt: "Rocket Spanish Level 1 dashboard with modules and lesson types",
      width: 1040,
      height: 726,
    },
    features: [
      {
        title: "Audio lessons",
        description:
          "Podcast-style lessons of about 20 minutes, each built around one conversation, with the transcript under the player. They play on iOS, Android and desktop.",
        image: {
          src: "/screenshots/es-03-audio-lesson.webp",
          alt: "Rocket Spanish audio lesson player with the transcript below",
          width: 1040,
          height: 726,
        },
      },
      {
        title: "Role Playing",
        description:
          "You pick one of the characters and say that person's lines yourself, choosing how much Spanish and English you see as a prompt.",
        image: {
          src: "/screenshots/es-04-role-playing.webp",
          alt: "Rocket Spanish Role Playing: choosing a character in the conversation",
          width: 1040,
          height: 726,
        },
      },
      {
        title: "Speak and get feedback",
        description:
          "Each line of the conversation has a record button. Voice recognition scores your pronunciation, starting with the first lesson.",
        image: {
          src: "/screenshots/es-05-transcript-voice.webp",
          alt: "Rocket Spanish conversation transcript with record buttons for voice recognition",
          width: 1040,
          height: 726,
        },
      },
      {
        title: "Language & Culture lessons",
        description:
          "Grammar and pronunciation explained step by step in English. The provider aligns these lessons with CEFR levels A1 to B2.",
        image: {
          src: "/screenshots/es-06-language-culture.webp",
          alt: "Rocket Spanish Language and Culture lesson on pronunciation",
          width: 1040,
          height: 726,
        },
      },
      {
        title: "Quizzes and review",
        description:
          "Short multiple-choice quizzes check what you just studied, with a brief explanation under the answer options.",
        image: {
          src: "/screenshots/es-07b-quiz-correct.webp",
          alt: "Rocket Spanish quiz showing the correct answer and explanations",
          width: 1040,
          height: 726,
        },
      },
    ],
  },
  // Reserved for the site owner's own opinion. Leave empty: an empty string hides the section.
  firstImpressions: "",
});
