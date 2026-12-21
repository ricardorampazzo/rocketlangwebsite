import { spanishPage } from "@/content/languages/spanish";
import { buildPresellPage } from "@/content/presell/shared";

export const spanishPresell = buildPresellPage(spanishPage, {
  path: "/try-spanish",
  cta: "Try Rocket Spanish Free",
  meta: {
    title: "Try Rocket Spanish Free: Learn to Speak Spanish as an Adult",
    description:
      "Try Rocket Spanish free: audio lessons, speaking practice with voice recognition and grammar explained in English. No credit card needed for the trial.",
  },
  screenshots: {
    speak: "/screenshots/es-05-transcript-voice.webp",
    onTheGo: "/screenshots/es-03-audio-lesson.webp",
    grammar: "/screenshots/es-06-language-culture.webp",
  },
});
