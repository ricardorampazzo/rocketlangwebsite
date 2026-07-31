import { OFFICIAL_ROCKET_SOURCES, rocketConfig } from "@/config/rocket";
import type { RocketLanguagesContent } from "@/types/content";

const verifiedAt = rocketConfig.lastVerifiedAt;
const displayVerifiedAt = rocketConfig.displayVerifiedAt;

export const rocketLanguagesContent: RocketLanguagesContent = {
  lastVerifiedAt: verifiedAt,
  displayVerifiedAt,
  independentNotice:
    "Independent website notice: This website is independently operated and is not owned or managed by Rocket Languages. Product information is based on the provider's official website and was last checked on July 31, 2026.",
  hero: {
    eyebrow: "Independent Language-Learning Guide",
    title: "Learn How Rocket Languages Combines Speaking, Listening, Grammar and Culture",
    description:
      "Rocket Languages is an online language-learning platform built around structured lessons, native-speaker audio, pronunciation practice, everyday conversations and cultural context. This independent guide explains what the provider currently offers, how the courses are organized and what to check before choosing a language and level.",
    primaryCta: "Try Rocket Languages Free",
    secondaryCta: "Explore the Course Guide",
    microcopy:
      "Product details are based on the Rocket Languages official website and were last checked on July 31, 2026.",
  },
  trustFacts: [
    {
      value: "14",
      title: "14 Language Options",
      description:
        "Rocket Languages currently lists 14 course options, including major spoken languages, American Sign Language, English and Ingles for native Spanish speakers.",
      sourceIds: ["help", "pricing"],
      providerReported: true,
    },
    {
      value: "22",
      title: "22 Years of Language Teaching",
      description:
        "The provider's official website states that Rocket Languages has been teaching languages for 22 years.",
      sourceIds: ["homepage", "about"],
      providerReported: true,
    },
    {
      value: "2,000,000+",
      title: "More Than 2 Million Members",
      description:
        "Rocket Languages reports a community of more than 2,000,000 members worldwide.",
      sourceIds: ["homepage"],
      providerReported: true,
    },
    {
      value: "4.7/5",
      title: "4.7 out of 5",
      description:
        "The official website currently displays an average rating of 4.7 out of 5 based on 5,462 customer reviews.",
      sourceIds: ["reviews"],
      providerReported: true,
    },
  ],
  trustFactsNote:
    "These figures are published by Rocket Languages and may change. Visit the provider's website for the latest information.",
  quickSummary: {
    heading: "Rocket Languages at a Glance",
    rows: [
      { label: "Course type", value: "Structured online language courses", sourceIds: ["homepage", "help"] },
      { label: "Language options", value: "14", sourceIds: ["help", "pricing"] },
      {
        label: "Typical lesson formats",
        value: "Audio, Language and Culture, Survival Kit",
        sourceIds: ["help"],
      },
      {
        label: "Pronunciation tool",
        value: "Rocket Record voice recognition",
        sourceIds: ["homepage", "help"],
      },
      { label: "Apps", value: "iOS and Android", sourceIds: ["help"] },
      {
        label: "Offline option",
        value: "Downloadable Audio lessons in the app",
        sourceIds: ["help"],
      },
      { label: "Access after purchase", value: "Lifetime access", sourceIds: ["homepage", "help"] },
      { label: "Free trial", value: "Available", sourceIds: ["homepage", "help"] },
      {
        label: "Refund policy",
        value: "60 days for covered direct purchases",
        sourceIds: ["refundPolicy"],
      },
      {
        label: "Pricing",
        value: "Varies by language, level and package",
        sourceIds: ["pricing", "help"],
      },
    ],
    footer: "Details are based on official Rocket Languages pages and may change.",
  },
  sections: [
    {
      id: "course-structure",
      title: "A Course Structure Designed Around Real Language Use",
      introduction:
        "According to Rocket Languages, a typical course combines several lesson formats instead of relying on vocabulary drills alone.",
      items: [
        {
          title: "Podcast-Style Audio Lessons",
          description:
            "Audio lessons focus on listening and speaking. They introduce conversations and include role-playing activities designed to help learners practice participating in common exchanges.",
          sourceIds: ["homepage", "help"],
        },
        {
          title: "Language and Culture Lessons",
          description:
            "These lessons explain grammar and language patterns while also introducing cultural topics such as literature, music, food, traditions and everyday customs.",
          sourceIds: ["homepage", "help"],
        },
        {
          title: "Survival Kit Lessons",
          description:
            "Survival Kit lessons expand vocabulary around practical, everyday topics and are designed to build word recognition for common situations.",
          sourceIds: ["help"],
        },
        {
          title: "Writing Lessons for Selected Languages",
          description:
            "Courses that use writing systems such as Japanese, Mandarin Chinese, Russian, Egyptian Arabic and Hindi include writing lessons. Rocket Sign Language and Rocket English use formats that differ from the standard course structure.",
          sourceIds: ["help"],
        },
      ],
    },
    {
      id: "pronunciation-speaking",
      title: "Practice Pronunciation and Both Sides of a Conversation",
      paragraphs: [
        "Rocket Languages includes Rocket Record, a voice-recognition tool that lets learners record words and phrases and receive pronunciation feedback. The official website also states that courses contain native-speaker recordings of useful vocabulary and expressions.",
        "Role Playing activities allow learners to practice both sides of common conversations. This can help a learner become familiar with the sequence of a dialogue before using the language outside the course.",
      ],
      note:
        "Rocket Record requires an internet connection. Browser and language support can vary, and the provider recommends using a supported browser such as Chrome or Safari for the fullest recording experience.",
    },
    {
      id: "listening-review",
      title: "Combine Listening Practice with Reinforcement Activities",
      paragraphs: [
        "The courses include downloadable audio tracks and activities intended to reinforce recall, listening, speaking and other course material. Rocket Languages states that its reinforcement activities identify areas where a learner needs more practice and bring difficult words and phrases back for review.",
      ],
    },
    {
      id: "culture-context",
      title: "Learn More Than Isolated Words and Phrases",
      paragraphs: [
        "Rocket Languages presents language and culture as connected parts of the course. Along with grammar and vocabulary, lessons introduce cultural context such as greetings, foods, holidays and local customs. The provider also states that courses are adapted to the practical characteristics of each language rather than using exactly the same lesson template for every course.",
      ],
    },
    {
      id: "access-devices",
      title: "Study on the Web, iOS or Android",
      paragraphs: [
        "Rocket Languages provides access through supported web browsers and mobile apps for iOS and Android. Progress syncs between the web and app versions when the learner signs in with the same account.",
        "Most learning activities are available in the app, but the official FAQ states that some features including the Forum, Rocket Certification Test and Search are not currently available there.",
        "Podcast-style Audio lessons can be downloaded through the mobile app for offline listening. Rocket Record still requires an internet connection.",
      ],
    },
    {
      id: "lifetime-access",
      title: "One Purchase, Ongoing Course Access",
      paragraphs: [
        "Rocket Languages states that purchased courses include lifetime access. Learners can return after a break and continue from their saved progress. The provider also states that course updates and improvements are included for purchased courses.",
      ],
      note:
        "For courses that offer a six-month payment plan, the official FAQ states that full lifetime access remains after all six payments have been completed.",
    },
    {
      id: "free-trial",
      title: "Explore the Course Before Making a Purchase",
      paragraphs: [
        "Rocket Languages offers a free trial so prospective learners can examine the lesson format before buying. According to the official FAQ, the trial includes an Intro Module, additional Audio lessons and Language and Culture lessons.",
        "For courses with Levels 2, 3 or Play the Part, the free trial also provides access to the first Audio lesson and Language and Culture lesson in those sections, helping learners assess the level and format.",
      ],
      note: "The official trial pages state that no credit card is required.",
      cta: { label: "Explore the Free Trial", variant: "free-trial" },
    },
    {
      id: "pricing",
      title: "Pricing Depends on the Language and Course Package",
      paragraphs: [
        "Rocket Languages allows learners to purchase individual levels or multi-level packages where those options are available. Some courses also offer a six-month payment plan. Prices, promotions, currencies and package structures may change, so this guide does not display a fixed price.",
      ],
      cta: { label: "Check Current Courses and Pricing", variant: "pricing" },
    },
    {
      id: "refund-policy",
      title: "Review the 60-Day Refund Policy Before Buying",
      paragraphs: [
        "The official Rocket Languages refund policy currently provides a 60-day, no-questions-asked full money-back guarantee for covered purchases.",
        "Refund requests require the order receipt and should be sent to Rocket Languages support. The provider states that its support team processes a refund within two working days and that it can take up to five working days to appear on a statement.",
        "For payment-plan purchases, the 60-day period starts on the date of the first payment. A request made within that period covers payments already made. After the 60-day period, future payments may be canceled, but earlier payments are no longer eligible for a refund under the stated policy.",
        "Purchases made through the iOS app are handled at the discretion of the Apple App Store and typically follow a 14-day refund policy.",
      ],
      cta: { label: "Read the Official Refund Policy", variant: "refund" },
    },
  ],
  languages: {
    title: "Choose From 14 Course Options",
    introduction: "The number of levels depends on the selected language.",
    threeLevelCourses: ["Spanish", "French", "German", "Italian", "Japanese", "Russian", "Mandarin Chinese"],
    levelOneCourses: [
      "Brazilian Portuguese",
      "Korean",
      "Egyptian Arabic",
      "Hindi",
      "American Sign Language",
      "English",
      "Ingles for native Spanish speakers",
    ],
    note:
      "Rocket Korean also has a Play the Part advanced conversational course. Other Play the Part availability should be confirmed on the current official course pages.",
    frameworkText:
      "Rocket Languages states that its courses are generally aligned with the Common European Framework of Reference. Its FAQ provides a broad guide of Level 1 around A1/A2, Level 2 around A2/B1 and Level 3 around B1/B2. The provider also notes that some courses use language-specific frameworks; for example, Rocket Japanese is designed with JLPT levels in mind.",
    frameworkCaution:
      "This is the provider's stated alignment and should not be interpreted as a third-party certification or a guaranteed examination result.",
    sourceIds: ["help", "pricing"],
  },
  suitability: {
    title: "Who May Find the Course Format Useful?",
    intro:
      "Based on the course format described by Rocket Languages, the program may be worth exploring for learners who:",
    items: [
      "prefer a structured path rather than isolated exercises",
      "want a combination of listening, speaking, grammar and cultural content",
      "value native-speaker audio and pronunciation practice",
      "want to study independently and return to the course over time",
      "want web and mobile access with synchronized progress",
      "would like to examine sample lessons before purchasing",
    ],
    note: "This is a description of the course format, not a promise of a specific learning result.",
    sourceIds: ["homepage", "help"],
  },
  considerations: [
    {
      title: "Course depth varies",
      description:
        "The number of levels and lesson structure varies by language. Check the exact course page before choosing a package.",
      sourceIds: ["help", "pricing"],
    },
    {
      title: "Some app features are unavailable",
      description:
        "The Forum, Rocket Certification Test and Search are not currently available in the mobile app, although progress syncs with the web version.",
      sourceIds: ["help"],
    },
    {
      title: "Voice recognition needs internet access",
      description:
        "Downloaded audio can be used offline in the app, but Rocket Record requires an internet connection.",
      sourceIds: ["help"],
    },
    {
      title: "Browser support can vary",
      description:
        "Rocket Languages recommends supported and current browsers. Voice-recognition behavior may vary by browser and language.",
      sourceIds: ["help"],
    },
    {
      title: "Pricing can change",
      description:
        "Course prices, packages, promotions and payment options should be confirmed directly with the provider.",
      sourceIds: ["pricing", "help"],
    },
    {
      title: "Results depend on study",
      description:
        "Rocket Languages provides learning tools and course content, but this independent guide does not promise fluency or a specific outcome.",
      sourceIds: ["terms"],
    },
  ],
  advantages: [
    {
      title: "Multiple learning formats",
      description:
        "The course structure combines audio, conversation, grammar, culture, vocabulary and reinforcement activities.",
      sourceIds: ["homepage", "help"],
    },
    {
      title: "Pronunciation practice",
      description:
        "Rocket Record provides recording and pronunciation-feedback functionality on supported devices and browsers.",
      sourceIds: ["homepage", "help"],
    },
    {
      title: "Native-speaker audio",
      description:
        "The provider states that courses include thousands of words and phrases recorded by native speakers.",
      sourceIds: ["homepage"],
      providerReported: true,
    },
    {
      title: "Long-term access",
      description:
        "Purchased courses include lifetime access rather than expiring at the end of a monthly subscription.",
      sourceIds: ["homepage", "help"],
    },
    {
      title: "Free trial",
      description:
        "Sample lessons allow prospective learners to examine the course structure before purchasing.",
      sourceIds: ["homepage", "help"],
    },
    {
      title: "Cross-device progress",
      description: "Progress syncs between supported web browsers and the iOS and Android apps.",
      sourceIds: ["help"],
    },
  ],
  limitations: [
    {
      title: "Level availability differs",
      description:
        "Not every language has three levels. Confirm the exact package available for the language you want to study.",
      sourceIds: ["help", "pricing"],
    },
    {
      title: "The app does not include every web feature",
      description:
        "The Forum, Rocket Certification Test and Search are not currently available in the mobile app.",
      sourceIds: ["help"],
    },
    {
      title: "Some tools require internet access",
      description: "Rocket Record cannot be used offline.",
      sourceIds: ["help"],
    },
    {
      title: "Voice-recognition support varies",
      description: "The provider states that results can vary by browser and language.",
      sourceIds: ["help"],
      providerReported: true,
    },
    {
      title: "Prices are not universal",
      description:
        "Pricing, packages and promotions differ between course options and can change over time.",
      sourceIds: ["pricing"],
    },
    {
      title: "No guaranteed outcome",
      description:
        "A course can provide structure and practice tools, but the site must not guarantee fluency, examination success or a specific learning timeline.",
      sourceIds: ["terms"],
    },
  ],
  buyerChecklist: [
    "Is your target language available?",
    "Does that language offer one level or three?",
    "Does the course level match your current ability?",
    "Do you prefer audio-led, independent study?",
    "Is pronunciation practice important to you?",
    "Will you mainly use the web version or the mobile app?",
    "Do you need all activities to work offline?",
    "Does the current package include the levels you want?",
    "Are you purchasing directly or through the iOS app?",
    "Have you reviewed the current refund terms?",
  ],
  faq: [
    {
      question: "What is Rocket Languages?",
      answer:
        "Rocket Languages is an online language-learning platform offering structured courses that combine Audio lessons, Language and Culture lessons, practical vocabulary, pronunciation tools and reinforcement activities.",
      sourceIds: ["homepage", "help"],
    },
    {
      question: "Which languages are available?",
      answer:
        "Rocket Languages currently lists 14 course options. Level availability varies by language, so check the current course page before choosing a package.",
      sourceIds: ["help", "pricing"],
    },
    {
      question: "Can I try Rocket Languages before buying?",
      answer:
        "Yes. The provider offers a free trial with an Intro Module and sample Audio and Language and Culture lessons. Higher levels and Play the Part also include sample lessons in the trial.",
      sourceIds: ["homepage", "help"],
    },
    {
      question: "Does the free trial require a credit card?",
      answer: "The official Rocket Languages trial pages currently state that no credit card is required.",
      sourceIds: ["homepage", "help"],
    },
    {
      question: "Does Rocket Languages include speaking practice?",
      answer:
        "Yes. The course includes native-speaker audio, Rocket Record voice recognition and Role Playing activities for practicing conversations. Feature support can vary by browser, device and language.",
      sourceIds: ["homepage", "help"],
    },
    {
      question: "Can I use Rocket Languages on a phone or tablet?",
      answer:
        "Yes. Rocket Languages provides iOS and Android apps, and progress syncs with the web version. Some web features are not available in the mobile app.",
      sourceIds: ["help"],
    },
    {
      question: "Can I study offline?",
      answer:
        "Podcast-style Audio lessons can be downloaded in the mobile app. Rocket Record requires an internet connection, and not every course feature works offline.",
      sourceIds: ["help"],
    },
    {
      question: "How long do I have access after purchasing?",
      answer:
        "Rocket Languages states that purchased courses include lifetime access. Payment-plan customers retain lifetime access after completing all required payments.",
      sourceIds: ["homepage", "help"],
    },
    {
      question: "Is Rocket Languages a monthly subscription?",
      answer:
        "The provider presents its course purchases as individual levels or multi-level packages with lifetime access. Some courses also offer a six-month payment plan. Check the current pricing page for the selected language.",
      sourceIds: ["pricing", "help"],
    },
    {
      question: "What is the refund period?",
      answer:
        "The official policy currently provides a 60-day full money-back guarantee for covered purchases. Purchases made through the iOS app follow Apple's separate refund rules and typically use a 14-day period.",
      sourceIds: ["refundPolicy"],
    },
    {
      question: "Does every language have three levels?",
      answer:
        "No. Spanish, French, German, Italian, Japanese, Russian and Mandarin Chinese currently have three levels. Several other languages currently have a Level 1 course.",
      sourceIds: ["help", "pricing"],
    },
    {
      question: "Does Rocket Languages guarantee fluency?",
      answer:
        "This independent website does not make that claim. The provider offers course content and learning tools, but individual results depend on factors such as starting level, practice and consistency.",
      sourceIds: ["terms"],
    },
  ],
  sourcesIntro:
    "The product details on this page were checked against the following Rocket Languages official sources on July 31, 2026.",
  sources: [
    {
      id: "homepage",
      title: "Rocket Languages Official Homepage",
      url: OFFICIAL_ROCKET_SOURCES.homepage,
      verifiedAt,
      supports: [
        "lifetime access",
        "pronunciation practice",
        "native-speaker audio",
        "conversation activities",
        "reinforcement",
        "downloadable audio",
        "cultural lessons",
        "course tailoring",
      ],
    },
    {
      id: "help",
      title: "Rocket Languages Help and FAQ",
      url: OFFICIAL_ROCKET_SOURCES.help,
      verifiedAt,
      supports: [
        "available languages and levels",
        "typical lesson types",
        "free-trial content",
        "app functionality",
        "synchronization",
        "browser requirements",
        "offline audio",
        "CEFR statement",
        "payment options",
      ],
    },
    {
      id: "pricing",
      title: "Rocket Languages Courses and Pricing",
      url: OFFICIAL_ROCKET_SOURCES.pricing,
      verifiedAt,
      supports: ["current course availability", "language selection", "current pricing options"],
    },
    {
      id: "refundPolicy",
      title: "Rocket Languages Refund Policy",
      url: OFFICIAL_ROCKET_SOURCES.refundPolicy,
      verifiedAt,
      supports: [
        "60-day guarantee",
        "refund request process",
        "payment-plan refund rules",
        "iOS purchase exception",
      ],
    },
    {
      id: "about",
      title: "About Rocket Languages",
      url: OFFICIAL_ROCKET_SOURCES.about,
      verifiedAt,
      supports: ["company history", "founding year", "the provider's stated mission"],
    },
    {
      id: "reviews",
      title: "Rocket Languages Reviews",
      url: OFFICIAL_ROCKET_SOURCES.reviews,
      verifiedAt,
      supports: ["the review count and rating displayed by the provider"],
    },
  ],
};
