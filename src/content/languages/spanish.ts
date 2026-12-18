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
  primaryCta: "Start the Free Spanish Lessons",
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
});
