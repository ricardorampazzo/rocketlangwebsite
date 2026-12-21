import { frenchPage } from "@/content/languages/french";
import { buildPresellPage } from "@/content/presell/shared";

export const frenchPresell = buildPresellPage(frenchPage, {
  path: "/try-french",
  cta: "Try Rocket French Free",
  meta: {
    title: "Try Rocket French Free: Learn to Speak French as an Adult",
    description:
      "Try Rocket French free: audio lessons, speaking practice with voice recognition and grammar explained in English. No credit card needed for the trial.",
  },
  screenshots: {
    speak: "/screenshots/fr-05-transcript-voice.webp",
    onTheGo: "/screenshots/fr-03-audio-lesson.webp",
    grammar: "/screenshots/fr-07-language-culture.webp",
  },
});
