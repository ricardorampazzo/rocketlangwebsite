import { languagePages } from "@/content/languages";
import { comparisonRows, learningPaths } from "@/content/languages/shared";
import { rocketLanguagesContent } from "@/content/rocket-languages";
import { routeMetadata } from "@/config/site";

const bestFor = comparisonRows().find((row) => row.label === "Best for")?.cells ?? [];

export const homeContent = {
  metadata: routeMetadata["/"],
  hero: {
    eyebrow: "Independent guide for adult learners",
    title: "The Best Way to Learn a Language as an Adult",
    description:
      "Apps, tutors, structured courses and self-study each suit a different goal, budget and schedule. Pick your language for an honest comparison of the four, and for what a structured course includes and costs.",
  },
  languagesTitle: "Choose Your Language",
  /** One card per language guide, built from src/content/languages. */
  languages: languagePages.map((page) => ({
    name: page.languageName,
    href: page.path,
    title: page.navLabel,
    description: `How adults can learn ${page.languageName} online: four approaches compared, plus ${page.courseName} levels, list prices and the free trial.`,
    priceNote: page.pricing.packages[0]?.listPrice
      ? `${page.courseName} from ${page.pricing.packages[0].listPrice}, paid once`
      : "",
    image: page.media.levelsImage,
  })),
  comingSoon: [{ name: "German", note: "A German guide is in the works." }],
  methods: {
    title: "Four Ways Adults Learn a Language",
    introduction:
      "Most learners use one of these approaches, or a mix. Each language guide compares them in detail, with the full pros and cons.",
    items: learningPaths("the language").map((path, index) => ({
      title: path.title,
      summary: path.summary,
      bestFor: bestFor[index]?.text ?? "",
    })),
    note: "General descriptions of each approach, not reviews of any particular product.",
  },
  rocket: {
    title: "About Rocket Languages",
    paragraph:
      "Both language guides look closely at Rocket Languages, a structured online course provider. Its courses combine podcast-style audio lessons, speaking practice with voice recognition, and grammar and culture lessons, with web and mobile access and lifetime access after purchase.",
    facts: rocketLanguagesContent.quickSummary.rows.filter((row) =>
      ["Course type", "Apps", "Access after purchase", "Free trial", "Refund policy"].includes(row.label),
    ),
    factsNote: rocketLanguagesContent.quickSummary.footer,
    overviewLink: { label: "Read the full Rocket Languages overview", href: "/rocket-languages-overview" },
    cta: "Try Rocket Languages Free",
    destinationNote:
      "Opens the Rocket Languages website, where you choose a language to start the free lessons.",
  },
  faq: rocketLanguagesContent.faq.slice(0, 6),
};
