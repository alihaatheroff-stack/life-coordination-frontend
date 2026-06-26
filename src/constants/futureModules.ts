export type ModuleStatus = "active" | "early-access" | "coming-soon";

export type FutureModuleId =
  | "spirit"
  | "soul"
  | "body"
  | "career"
  | "finance"
  | "family"
  | "relative"
  | "acquaintances"
  | "advocate"
  | "environment"
  | "life-school"
  | "accountability"
  | "reflections"
  | "practices"
  | "periodics"
  | "bp"
  | "a-z-live-testimonies"
  | "ai"
  | "contacto";

export type RegistrationStepKey =
  | "careerRating"
  | "financeRating"
  | "familyRating"
  | "relativesProfile";

export interface FutureModuleLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FutureModuleConfig {
  id: FutureModuleId;
  slug: string;
  label: string;
  emoji: string;
  status: ModuleStatus;
  tagline: string;
  vision: string;
  highlights: string[];
  path: string;
  registrationStepKey?: RegistrationStepKey;
  registrationPromo?: {
    title: string;
    description: string;
  };
  waitingList?: FutureModuleLink;
  exploreLink?: FutureModuleLink;
}

export const FUTURE_MODULES: FutureModuleConfig[] = [
  {
    id: "spirit",
    slug: "spirit",
    label: "Spirit",
    emoji: "🙏",
    status: "coming-soon",
    tagline: "Deepen your walk with God",
    vision:
      "A dedicated space for prayer, devotion, worship rhythms, and spiritual growth — woven into your daily life coordination.",
    highlights: [
      "Prayer and devotion tracking",
      "Spiritual habit rhythms",
      "Faith-centered reflection tools",
    ],
    path: "/spirit",
  },
  {
    id: "soul",
    slug: "soul",
    label: "Soul",
    emoji: "🧠",
    status: "coming-soon",
    tagline: "Clarity for mind and emotions",
    vision:
      "Tools for mental wellness, emotional balance, and inner purpose — aligned with faith and whole-person care.",
    highlights: [
      "Emotional wellness check-ins",
      "Purpose and identity reflection",
      "Counseling-aligned resources",
    ],
    path: "/soul",
  },
  {
    id: "body",
    slug: "body",
    label: "Body",
    emoji: "💪",
    status: "coming-soon",
    tagline: "Honor God with your health",
    vision:
      "Physical wellness, nutrition, rest, and movement — coordinated as part of a faithful, balanced life.",
    highlights: [
      "Health and fitness tracking",
      "Rest and recovery rhythms",
      "Body stewardship goals",
    ],
    path: "/body",
  },
  {
    id: "career",
    slug: "career",
    label: "Career",
    emoji: "💼",
    status: "early-access",
    tagline: "Where career meets character",
    vision:
      "Our Career Platform highlights who you are, not just what you've done. Roles that value integrity, character, and purpose.",
    highlights: [
      "Purpose-driven professional profiles",
      "Faith-aligned hiring and services",
      "Work-life balance integration",
    ],
    path: "/career",
    registrationStepKey: "careerRating",
    registrationPromo: {
      title: "Work Platform — Join the Waiting List",
      description:
        "Our Career Platform highlights who you are, not just what you've done. Join the waiting list to be first in when we launch roles that value integrity, character, and purpose.",
    },
    waitingList: {
      label: "Join Work Platform Waiting List",
      href: "https://www.lifecoordination.com/work",
      external: true,
    },
    exploreLink: {
      label: "Explore early access",
      href: "/work",
    },
  },
  {
    id: "finance",
    slug: "finance",
    label: "Finance",
    emoji: "💰",
    status: "coming-soon",
    tagline: "Stewardship with clarity",
    vision:
      "Unified financial oversight for donations, stewardship, and platform funding — built for faith-centered financial peace.",
    highlights: [
      "Giving and tithing tools",
      "Stewardship dashboards",
      "Faith-aligned financial planning",
    ],
    path: "/finance",
    registrationStepKey: "financeRating",
    registrationPromo: {
      title: "Finance Platform — Join the Waiting List",
      description:
        "Unified financial oversight for donations, stewardship, and platform funding is coming soon. Join the waiting list — and explore tithing if you'd like to support the mission today.",
    },
    waitingList: {
      label: "Join Finance Platform Waiting List",
      href: "https://www.lifecoordination.com/finance",
      external: true,
    },
    exploreLink: {
      label: "Learn about tithing & giving",
      href: "/treasury",
    },
  },
  {
    id: "family",
    slug: "family",
    label: "Family",
    emoji: "👨‍👩‍👧‍👦",
    status: "coming-soon",
    tagline: "Coordinate life at home",
    vision:
      "Tools to nurture family relationships, shared goals, and household rhythms within your faith journey.",
    highlights: [
      "Family goal coordination",
      "Shared calendars and rhythms",
      "Household wellness tracking",
    ],
    path: "/family",
    registrationStepKey: "familyRating",
    registrationPromo: {
      title: "Periodics — Families & Seniors",
      description:
        "Life coordination for families and seniors is on the way. Join the waiting list to be notified when Periodics launches.",
    },
    waitingList: {
      label: "Join Periodics Waiting List",
      href: "https://www.lifecoordination.com/periodics",
      external: true,
    },
  },
  {
    id: "relative",
    slug: "relative",
    label: "Relative",
    emoji: "🤝",
    status: "coming-soon",
    tagline: "Stay connected with extended family",
    vision:
      "Coordinate care, communication, and connection across relatives — strengthening extended family bonds.",
    highlights: [
      "Extended family coordination",
      "Care and check-in reminders",
      "Shared family milestones",
    ],
    path: "/relative",
    registrationStepKey: "relativesProfile",
    registrationPromo: {
      title: "Periodics — Relatives",
      description:
        "Coordinate life with relatives and extended family. Join the waiting list for early access to Periodics.",
    },
    waitingList: {
      label: "Join Periodics Waiting List",
      href: "https://www.lifecoordination.com/periodics",
      external: true,
    },
  },
  {
    id: "acquaintances",
    slug: "acquaintances",
    label: "Acquaintances",
    emoji: "🌐",
    status: "coming-soon",
    tagline: "Meaningful wider connections",
    vision:
      "Nurture acquaintances and community ties with intention — beyond close family and friends.",
    highlights: [
      "Community connection tools",
      "Intentional outreach tracking",
      "Wider network coordination",
    ],
    path: "/acquaintances",
  },
  {
    id: "advocate",
    slug: "advocate",
    label: "Advocate",
    emoji: "⚖️",
    status: "coming-soon",
    tagline: "Stand for what matters",
    vision:
      "Resources and coordination for advocacy, justice, and standing up for faith-aligned causes.",
    highlights: [
      "Advocacy action tracking",
      "Cause coordination tools",
      "Community mobilization",
    ],
    path: "/advocate",
  },
  {
    id: "environment",
    slug: "environment",
    label: "Environment",
    emoji: "🌿",
    status: "coming-soon",
    tagline: "Steward creation well",
    vision:
      "Environmental stewardship tools aligned with caring for God's creation in daily life.",
    highlights: [
      "Sustainability habits",
      "Creation-care goals",
      "Community environmental action",
    ],
    path: "/environment",
  },
  {
    id: "life-school",
    slug: "life-school",
    label: "Life School",
    emoji: "🎓",
    status: "coming-soon",
    tagline: "Learn for life, not just exams",
    vision:
      "Practical life education — skills, wisdom, and formation for every season of life.",
    highlights: [
      "Life skills curriculum",
      "Mentor-guided learning",
      "Faith-integrated education",
    ],
    path: "/life-school",
  },
  {
    id: "accountability",
    slug: "accountability",
    label: "Accountability",
    emoji: "🛡️",
    status: "coming-soon",
    tagline: "Grow together with support",
    vision:
      "Accountability partnerships and progress tracking to help you stay aligned with your goals and values.",
    highlights: [
      "Accountability partner matching",
      "Goal progress check-ins",
      "Encouragement and support flows",
    ],
    path: "/accountability",
  },
  {
    id: "reflections",
    slug: "reflections",
    label: "Reflections",
    emoji: "💡",
    status: "coming-soon",
    tagline: "Pause, process, grow",
    vision:
      "Guided reflection prompts and journaling to help you process life with wisdom and faith.",
    highlights: [
      "Daily reflection prompts",
      "Guided journaling flows",
      "Insight and growth tracking",
    ],
    path: "/reflections",
  },
  {
    id: "practices",
    slug: "practices",
    label: "Practices",
    emoji: "🎯",
    status: "coming-soon",
    tagline: "Build habits that last",
    vision:
      "Habit formation and spiritual practices — small daily steps toward lasting transformation.",
    highlights: [
      "Habit streak tracking",
      "Practice library",
      "Community practice groups",
    ],
    path: "/practices",
  },
  {
    id: "periodics",
    slug: "periodics",
    label: "Periodics",
    emoji: "📅",
    status: "coming-soon",
    tagline: "Life rhythms for every season",
    vision:
      "Coordinate periodic life events, seasons, and milestones for families, seniors, and relatives.",
    highlights: [
      "Seasonal life planning",
      "Family and senior coordination",
      "Milestone reminders",
    ],
    path: "/periodics",
  },
  {
    id: "bp",
    slug: "bp",
    label: "BP",
    emoji: "❤️‍🩹",
    status: "coming-soon",
    tagline: "Track vital wellness",
    vision:
      "Blood pressure and vital health tracking integrated into your whole-life coordination.",
    highlights: [
      "BP and vitals logging",
      "Health trend insights",
      "Provider-ready summaries",
    ],
    path: "/bp",
  },
  {
    id: "a-z-live-testimonies",
    slug: "a-z-live-testimonies",
    label: "A-Z Live Testimonies",
    emoji: "🎤",
    status: "coming-soon",
    tagline: "Share what God has done",
    vision:
      "A living archive of testimonies — from A to Z — celebrating God's work in our community.",
    highlights: [
      "Video and audio testimonies",
      "Community story archive",
      "Inspiration by topic",
    ],
    path: "/a-z-live-testimonies",
  },
  {
    id: "ai",
    slug: "ai",
    label: "AI",
    emoji: "✨",
    status: "coming-soon",
    tagline: "Faith-aligned intelligence",
    vision:
      "AI tools designed with Christian values — counsel, search, and assistance for your life journey.",
    highlights: [
      "Faith-centered AI counsel",
      "Life coordination assistance",
      "Values-aligned recommendations",
    ],
    path: "/ai",
  },
  {
    id: "contacto",
    slug: "contacto",
    label: "Contact",
    emoji: "✉️",
    status: "coming-soon",
    tagline: "We're here for you",
    vision:
      "Direct contact and support channels for the Life Coordination community.",
    highlights: [
      "Support requests",
      "Community outreach",
      "Partnership inquiries",
    ],
    path: "/contacto",
  },
];

/** Life-area module slugs routed via FutureModulePage in App.tsx */
export const LIFE_AREA_MODULE_SLUGS = FUTURE_MODULES.map((m) => m.slug);

const bySlug = new Map(FUTURE_MODULES.map((m) => [m.slug, m]));
const byPath = new Map(FUTURE_MODULES.map((m) => [m.path, m]));
const byRegistrationStep = new Map(
  FUTURE_MODULES.filter((m) => m.registrationStepKey).map((m) => [
    m.registrationStepKey!,
    m,
  ])
);

export function getFutureModuleBySlug(slug: string): FutureModuleConfig | undefined {
  return bySlug.get(slug);
}

export function getFutureModuleByPath(path: string): FutureModuleConfig | undefined {
  return byPath.get(path);
}

export function getFutureModuleByRegistrationStep(
  key: string
): FutureModuleConfig | undefined {
  return byRegistrationStep.get(key as RegistrationStepKey);
}

export function getModuleStatusLabel(status: ModuleStatus): string {
  switch (status) {
    case "early-access":
      return "Early Access";
    case "coming-soon":
      return "Coming Soon";
    case "active":
      return "Live";
    default:
      return "";
  }
}

export function getModuleStatusBadgeClass(status: ModuleStatus): string {
  switch (status) {
    case "early-access":
      return "border-sky-300/80 bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-500/40";
    case "coming-soon":
      return "border-amber-300/80 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-500/40";
    case "active":
      return "border-emerald-300/80 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300";
    default:
      return "";
  }
}

export function getNavBadgeLabel(status: ModuleStatus): string | undefined {
  switch (status) {
    case "early-access":
      return "Early";
    case "coming-soon":
      return "Soon";
    default:
      return undefined;
  }
}
