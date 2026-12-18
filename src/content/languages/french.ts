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
  primaryCta: "Start the Free French Lessons",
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
});
