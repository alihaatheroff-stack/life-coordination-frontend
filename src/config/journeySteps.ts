import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Pencil,
  Compass,
  Network,
  Video,
  Heart,
  Bell,
  Bot,
  Target,
  Brain,
  Shuffle,
  Users,
  ScrollText,
  Sparkles,
  CloudRain,
  MessageCircle,
  ArrowRightCircle,
  Layers,
} from "lucide-react";

export type JourneySubCard = {
  id: string;
  title: string;
  description: string;
  footnote?: string;
  icon: LucideIcon;
  gradient: string;
  iconClass: string;
};

export type JourneyStep = {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  /** Uppercase label for the landing top nav */
  navLabel?: string;
  subtitle?: string;
  icon: LucideIcon;
  accent: string;
  iconBg: string;
  glow: string;
  activeBorder: string;
  activeShadow: string;
  reason: string;
  /** Optional multi-paragraph body copy (renders instead of reason when set) */
  bodyParagraphs?: string[];
  heroImage: string;
  heroImageAlt: string;
  heroImagePosition?: string;
  heroImageFit?: "cover" | "contain";
  scripture?: { ref: string; text: string; note?: string };
  subCards: JourneySubCard[];
  route: string;
  learnMoreRoute?: string;
  secondaryRoute?: string;
  ctaLabel: string;
  secondaryCtaLabel?: string;
  /** Step 1 only — perspective intro strip */
  perspectives?: {
    num: number;
    title: string;
    description: string;
    gradient: string;
    icon: LucideIcon;
    glow: string;
    image: string;
    /** CSS object-position, e.g. "center center" */
    imagePosition?: string;
  }[];
};

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 1,
    slug: "story-tell",
    title: "Story Telling",
    shortTitle: "Story-tell",
    navLabel: "STORY",
    icon: BookOpen,
    accent: "text-orange-600 dark:text-orange-400",
    iconBg: "from-orange-500 to-amber-600",
    activeBorder: "border-orange-500",
    activeShadow: "shadow-[0_8px_30px_-8px_rgba(249,115,22,0.45)]",
    glow: "bg-orange-400/20",
    heroImage: "/images/story-telling.png",
    heroImagePosition: "center center",
    heroImageAlt: "Tell your story with faith",
    reason:
      "Your story is the starting point — write it, save it, and build from there.",
    bodyParagraphs: [
      "Life Coordination offers a safe, judgment-free space to share your life story honestly and anonymously—no face, no name, no performance required. Your story is explored through multiple perspectives, including biblical, spiritual, ethical, personal, and AI-based insights that help you gain understanding, healing, and practical next steps. We do not assume, label, or fix you; we simply listen and help you see your truth more clearly. By sharing your experiences, you may find your own path forward while helping others facing similar struggles. The goal is healing, growth, freedom, and a deeper connection with God.",
    ],
    subCards: [],
    perspectives: [
      {
        num: 1,
        title: "Story",
        description:
          "Start here — tell it exactly as you lived it. No polish, no sermon, just the honest details of what happened. This is your ground truth, and every other lens builds on it.",
        gradient: "from-orange-500 to-amber-500",
        icon: BookOpen,
        glow: "bg-orange-400/25",
        image: "/images/jesus-welcome.jpg",
        imagePosition: "center 40%",
      },
      {
        num: 2,
        title: "Bible",
        description:
          "Let Scripture speak into your story. See where God's Word echoes, challenges, or comforts what you've been through — and write from that place of truth.",
        gradient: "from-sky-500 to-blue-600",
        icon: ScrollText,
        glow: "bg-sky-400/25",
        image: "/images/bible-reading.jpg",
        imagePosition: "center center",
      },
      {
        num: 3,
        title: "Body of Christ (BOC)",
        description:
          "How would your church family hold this with you? Write as if you're sharing with believers who love you — with wisdom, accountability, and grace.",
        gradient: "from-violet-500 to-purple-600",
        icon: Users,
        glow: "bg-violet-400/25",
        image: "/images/famous-church.jpg",
        imagePosition: "center 35%",
      },
      {
        num: 4,
        title: "Good",
        description:
          "Even hard seasons carry gifts. Name what grew in you, who showed up, and what God did that you'd miss if you only looked at the pain.",
        gradient: "from-teal-500 to-emerald-500",
        icon: Sparkles,
        glow: "bg-teal-400/25",
        image: "/images/peaceful-landscape.jpg",
        imagePosition: "center center",
      },
      {
        num: 5,
        title: "AI's Take",
        description:
          "Step back and let AI spot patterns you might not see — themes, triggers, and connections across your story. Use it as a mirror, not a replacement for prayer.",
        gradient: "from-cyan-500 to-sky-600",
        icon: Bot,
        glow: "bg-cyan-400/25",
        image: "/images/holistic-wellness.jpg",
        imagePosition: "center center",
      },
      {
        num: 6,
        title: "Bad",
        description:
          "Give voice to what hurt — the loss, the wrong, the confusion. You don't have to rush to forgiveness here; honesty is how healing actually starts.",
        gradient: "from-rose-500 to-pink-600",
        icon: CloudRain,
        glow: "bg-rose-400/25",
        image: "/images/mountain-landscape.jpg",
        imagePosition: "center 60%",
      },
      {
        num: 7,
        title: "Reader's Take",
        description:
          "Imagine someone reading your chapter years from now. What would they feel, learn, or pray? Write for the person who needs your story next.",
        gradient: "from-amber-500 to-orange-500",
        icon: MessageCircle,
        glow: "bg-amber-400/25",
        image: "/images/unity-hands.jpg",
        imagePosition: "center center",
      },
      {
        num: 8,
        title: "Now What",
        description:
          "Turn reflection into movement. What's one step you can take this week — a conversation, a boundary, a habit, a prayer? Make it small enough to actually do.",
        gradient: "from-emerald-500 to-green-600",
        icon: ArrowRightCircle,
        glow: "bg-emerald-400/25",
        image: "/images/community-driven.jpg",
        imagePosition: "center 40%",
      },
      {
        num: 9,
        title: "Re-frame (Me)",
        description:
          "Look at the same chapter through today's eyes. What do you understand now that you couldn't then? Update the story — you're allowed to change how you tell it.",
        gradient: "from-indigo-500 to-violet-600",
        icon: Layers,
        glow: "bg-indigo-400/25",
        image: "/images/jesus-reaching.jpg",
        imagePosition: "center 30%",
      },
    ],
    route: "/document",
    learnMoreRoute: "/storytelling/learn-more",
    ctaLabel: "Start Your Story",
  },
  {
    id: 2,
    slug: "current",
    title: "Current",
    shortTitle: "Current",
    navLabel: "JOURNAL",
    subtitle: "Journaling",
    icon: Pencil,
    accent: "text-emerald-600 dark:text-emerald-400",
    iconBg: "from-emerald-500 to-teal-600",
    activeBorder: "border-emerald-500",
    activeShadow: "shadow-[0_8px_30px_-8px_rgba(16,185,129,0.4)]",
    glow: "bg-emerald-400/20",
    heroImage: "/images/journal-writing.png",
    heroImagePosition: "center center",
    heroImageAlt: "Journal your present moment",
    reason:
      "Name how life feels today — honest journaling connects your past to your future.",
    bodyParagraphs: [
      "The Journal is a tool for honest self-reflection and personal growth. It encourages you to check in regularly, record your thoughts, feelings, and experiences, and be truthful about where you are in life. You can write, speak, or record video entries that are transcribed and analyzed to identify patterns, challenges, and areas for growth. AI helps uncover insights you may not notice on your own, while reminders keep you consistent over time. Over time, your journal becomes a record of your healing, progress, and spiritual journey, showing how far you have come and guiding your next steps forward.",
    ],
    subCards: [],
    route: "/journal",
    learnMoreRoute: "/journal/learn-more",
    ctaLabel: "Open Journal",
  },
  {
    id: 3,
    slug: "future",
    title: "Future",
    shortTitle: "Future",
    navLabel: "PLANNER",
    subtitle: "Planned",
    icon: Compass,
    accent: "text-blue-600 dark:text-blue-400",
    iconBg: "from-blue-500 to-indigo-600",
    activeBorder: "border-blue-500",
    activeShadow: "shadow-[0_8px_30px_-8px_rgba(59,130,246,0.4)]",
    glow: "bg-blue-400/20",
    heroImage: "/images/future-planning.png",
    heroImagePosition: "center center",
    heroImageAlt: "Plan your future with purpose",
    reason:
      "Set goals rooted in faith — plan the life you're called to, one step at a time.",
    bodyParagraphs: [
      "The Future section helps you plan your life around your faith, purpose, and calling rather than fear, past experiences, or outside expectations. It encourages you to seek God's direction first, then set meaningful goals that align with that purpose. You can create goals, connect them to key life areas, and track progress honestly over time. The focus is on steady growth, balance, and living according to your values each day. By combining faith, intentional planning, and consistent action, the system helps you move toward the person you believe you are called to become.",
    ],
    subCards: [],
    route: "/goals",
    learnMoreRoute: "/goals/learn-more",
    ctaLabel: "Set Your Goals",
  },
  {
    id: 4,
    slug: "coordinator",
    title: "Coordinator",
    shortTitle: "Coordinator",
    navLabel: "COORDINATOR",
    icon: Network,
    accent: "text-violet-600 dark:text-violet-400",
    iconBg: "from-violet-500 to-purple-600",
    activeBorder: "border-violet-500",
    activeShadow: "shadow-[0_8px_30px_-8px_rgba(139,92,246,0.4)]",
    glow: "bg-violet-400/20",
    heroImage: "/images/coordinator-signpost.png",
    heroImagePosition: "center center",
    heroImageAlt: "Coordinate your whole journey",
    reason:
      "See past, present, and future in one place — your personal alignment dashboard.",
    bodyParagraphs: [
      "The Coordinator brings together your past experiences, current reflections, and future goals into one connected personal growth journey. It analyzes your story, journal entries, and goals to identify patterns, track progress, and show how different parts of your life connect. An alignment score serves as a guide—not a judgment—helping you understand where you are and where you want to go. The system creates personalized action steps and can involve an accountability partner for support and encouragement. Its purpose is to help you stay focused, connected, and aligned with your values, purpose, and long-term growth.",
    ],
    subCards: [],
    route: "/coordinator-dashboard",
    learnMoreRoute: "/coordinator-dashboard/learn-more",
    ctaLabel: "Open Coordinator Dashboard",
  },
  {
    id: 5,
    slug: "connect",
    title: "Connect",
    shortTitle: "Connect",
    navLabel: "CONNECT",
    icon: Video,
    accent: "text-rose-600 dark:text-rose-400",
    iconBg: "from-rose-500 to-red-600",
    activeBorder: "border-rose-500",
    activeShadow: "shadow-[0_8px_30px_-8px_rgba(244,63,94,0.4)]",
    glow: "bg-rose-400/20",
    heroImage: "/images/connect-coordination.png",
    heroImagePosition: "center center",
    heroImageAlt: "Connect with believers",
    reason:
      "Meet others on the same path — random chat or purpose-matched conversations.",
    bodyParagraphs: [
      "Connect brings people together through anonymous, purpose-driven conversations focused on support, prayer, encouragement, and shared experiences. Rather than random chatting, you are matched with others who share similar interests, struggles, values, or faith journeys. Privacy and safety are prioritized through verification and protective measures that encourage honest communication without fear of judgment. AI helps initiate meaningful conversations and provides personalized prompts based on your experiences and goals. After each interaction, you are encouraged to reflect on what you learned, turning every conversation into an opportunity for growth, connection, and deeper understanding.",
    ],
    subCards: [],
    route: "/random-chat",
    learnMoreRoute: "/connect/learn-more",
    secondaryRoute: "/jetsi",
    ctaLabel: "Random Chat",
    secondaryCtaLabel: "Purpose Match",
  },
];
