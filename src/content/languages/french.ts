import { buildLanguagePage } from "@/content/languages/shared";

// Every figure below was checked against the official Rocket French course and pricing
// pages on 2026-12-18. Do not add a number without a source; leave the field empty instead.
export const frenchPage = buildLanguagePage({
  language: "french",
  languageName: "French",
  courseName: "Rocket French",
  path: "/learn-french",
  verifiedAt: "2026-12-18",
  displayVerifiedAt: "December 18, 2026",
  meta: {
    title: "The Best Way to Learn French Online as an Adult (2026 Guide)",
    description:
      "Compare apps, tutors, structured courses and self-study for learning French online as an adult, then see Rocket French levels, list prices and the free trial.",
  },
  hero: {
    title: "The Best Way to Learn French Online as an Adult",
    subtitle:
      "There is no single best method, only the best fit for your goal. This guide compares the four main ways adults learn French online and shows where a structured French course makes the most sense.",
  },
  primaryCta: "Try Rocket French Free",
  secondaryCta: "See Rocket French Levels and Pricing",
  languageNote:
    "French shares a large amount of vocabulary with English, which makes reading approachable early on. Listening and speaking are usually harder: many written letters are silent, words run together in speech and the nasal vowels have no close English equivalent. That gap between written and spoken French is the main reason guided audio and pronunciation practice are worth having from the beginning.",
  voices: {
    title: "Native French speakers",
    description:
      "The recordings use native French voices, and the lessons include tips on local etiquette.",
  },
  rating: { score: "4.6", reviewCount: "1,160" },
  packages: [
    {
      name: "Level 1",
      lessonHours: "138",
      audioLessons: "29",
      languageLessons: "35",
      cultureLessons: "35",
      practiceConversations: "29",
      voicePhrases: "3,636",
      listPrice: "$149.95",
    },
    {
      name: "Levels 1 & 2",
      lessonHours: "262",
      audioLessons: "58",
      languageLessons: "65",
      cultureLessons: "65",
      practiceConversations: "58",
      voicePhrases: "7,381",
      listPrice: "$299.90",
    },
    {
      name: "Levels 1, 2 & 3",
      lessonHours: "385",
      audioLessons: "86",
      languageLessons: "95",
      cultureLessons: "95",
      practiceConversations: "86",
      voicePhrases: "10,355",
      listPrice: "$449.85",
    },
  ],
  media: {
    // Sizes read from the files on 2026-12-18. Do not edit or recompress the files.
    video: {
      src: "/videos/rocket-french-tour.mp4",
      mobileSrc: "/videos/rocket-french-tour-480.mp4",
      // Real course screen on the navy background, made by `npm run posters`.
      poster: "/videos/rocket-french-tour-poster.webp",
      caption:
        "A 30-second look inside Rocket French Level 1. Screens recorded from a member account, December 2026.",
      width: 1280,
      height: 720,
      // The title card runs 0-3 s and fades out by 3.75 s in both files (full and 480).
      startAt: 4,
      duration: "PT32S",
      recordedAt: "2026-12-18",
    },
    shareImage: {
      src: "/og/learn-french.jpg",
      alt: "Rocket French Role Playing screen from the course",
      width: 1200,
      height: 630,
    },
    levelsImage: {
      src: "/screenshots/fr-01-levels.webp",
      alt: "Rocket French course levels: beginner, intermediate and advanced",
      width: 1040,
      height: 772,
    },
    dashboardImage: {
      src: "/screenshots/fr-02-dashboard.webp",
      alt: "Rocket French Level 1 dashboard with modules and lesson types",
      width: 1040,
      height: 772,
    },
    features: [
      {
        title: "Audio lessons",
        description:
          "Podcast-style lessons of about 20 minutes, each built around one conversation, with the transcript under the player. They play on iOS, Android and desktop.",
        image: {
          src: "/screenshots/fr-03-audio-lesson.webp",
          alt: "Rocket French audio lesson player with the transcript below",
          width: 1040,
          height: 772,
        },
      },
      {
        title: "Role Playing",
        description:
          "You pick one of the characters and say that person's lines yourself, choosing how much French and English you see as a prompt.",
        image: {
          src: "/screenshots/fr-04-role-playing.webp",
          alt: "Rocket French Role Playing: choosing a character in the conversation",
          width: 1040,
          height: 772,
        },
      },
      {
        title: "Speak and get feedback",
        description:
          "Each line of the conversation has a record button. Voice recognition scores your pronunciation, starting with the first lesson.",
        image: {
          src: "/screenshots/fr-05-transcript-voice.webp",
          alt: "Rocket French conversation transcript with record buttons for voice recognition",
          width: 1040,
          height: 772,
        },
      },
      {
        title: "Language & Culture lessons",
        description:
          "Grammar and pronunciation explained step by step in English. The provider aligns these lessons with CEFR levels A1 to B2.",
        image: {
          src: "/screenshots/fr-07-language-culture.webp",
          alt: "Rocket French Language and Culture lesson on the alphabet and pronunciation",
          width: 1040,
          height: 772,
        },
      },
      {
        title: "Culture notes",
        description:
          "Lessons include tips on local etiquette, such as which greeting fits which situation in France.",
        image: {
          src: "/screenshots/fr-08-culture.webp",
          alt: "Rocket French culture note about greetings in France",
          width: 1040,
          height: 772,
        },
      },
      {
        title: "Flashcards",
        description:
          "Flashcards drill the phrases from each lesson. After each card you rate it Easy, Good or Hard.",
        image: {
          src: "/screenshots/fr-06b-flashcard-back.webp",
          alt: "Rocket French flashcard answer with Easy, Good and Hard buttons",
          width: 1040,
          height: 772,
        },
      },
    ],
  },
  // Reserved for the site owner's own opinion. Leave empty: an empty string hides the section.
  firstImpressions: "",
});
