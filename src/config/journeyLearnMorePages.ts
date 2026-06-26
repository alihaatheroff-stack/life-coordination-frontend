import { JOURNEY_STEPS } from "@/config/journeySteps";

export type LearnMoreFeature = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  reason?: string;
};

export type LearnMoreSection = {
  id?: string;
  title: string;
  intro?: string;
  paragraphs?: string[];
  numberedSteps?: string[];
  bulletList?: string[];
  features?: LearnMoreFeature[];
  perspectives?: { num: number; title: string; description: string }[];
};

export type LearnMorePageConfig = {
  stepLabel: string;
  title: string;
  tagline?: string;
  intro?: string[];
  sections: LearnMoreSection[];
  actionRoute: string;
  actionLabel: string;
  reviewSectionId?: string;
};

const STORY_PERSPECTIVES =
  JOURNEY_STEPS[0].perspectives?.map((p) => ({
    num: p.num,
    title: p.title,
    description: p.description,
  })) ?? [];

export const JOURNEY_LEARN_MORE_PAGES: Record<string, LearnMorePageConfig> = {
  "story-tell": {
    stepLabel: "Step 1 — Story-Tell",
    title: "Anonymous Story-Telling",
    tagline: "Your Story Matters. Your Healing Starts Here.",
    intro: [
      "Perhaps you have been carrying your past alone. Perhaps you have been judged, misunderstood, or ignored. Perhaps you have never been able to tell your whole story without fear. Life Coordination changes that.",
      "Perhaps you have a story that has never been fully told. Perhaps you have wounds that have never been fully healed. Perhaps you have tried to move forward, but your past keeps pulling you back. You have been told to \"just get over it\" or \"leave it in the past.\" But you know it is not that simple. You need to process it. You need to name it. You need to be heard.",
    ],
    sections: [
      {
        title: "Solution",
        paragraphs: [
          "Life Coordination gives you a safe place to tell your story. You can stay anonymous. You can leave your camera off. You do not have to perform. You do not have to pretend. You simply share your raw, honest past.",
          "Then, you see it through 8 powerful perspectives: the Bible's take, the Church's take, what is good, what is harmful, what AI observes, your own reframed reflection, what the reader can learn, and what action you can take now.",
          "Your story is not just for you. It is for the next person walking through the same fire.",
        ],
      },
      {
        id: "how-it-works",
        title: "How It Works",
        numberedSteps: [
          "Write your raw story without editing or censoring.",
          "View your story through 8 different perspectives.",
          "Reframe your story through a biblical lens.",
          "Choose to share it anonymously or unveiled to help others.",
        ],
      },
      {
        title: "Key Benefits",
        bulletList: [
          "Gain clarity and freedom from your past.",
          "Stop carrying shame that was never yours.",
          "Help others by sharing your journey.",
          "Become part of a community that understands.",
        ],
      },
      {
        title: "Invitation",
        paragraphs: [
          "Your story is not too messy for God. And it is not too messy for us. You do not have to be perfect. You just have to be honest.",
          "Your story could be the roadmap someone else needs to survive tonight.",
        ],
      },
      {
        id: "perspectives",
        title: "Nine Perspective Points",
        intro:
          "Each chapter of your story can be read through different lenses. Work through these perspectives one at a time — each adds depth, honesty, and direction to what you write.",
        perspectives: STORY_PERSPECTIVES,
      },
    ],
    actionRoute: "/document",
    actionLabel: "Start Your Anonymous Story",
    reviewSectionId: "how-it-works",
  },

  current: {
    stepLabel: "Step 2 — Current",
    title: "Current (Journaling)",
    tagline: "Name how life feels today — honest journaling connects your past to your future.",
    intro: [
      "Your present reality is the bridge between your past story and your future purpose. The Current step helps you show up honestly — in prayer, in writing, and in daily reflection — so you can move forward with clarity instead of carrying what you refuse to name.",
    ],
    sections: [
      {
        id: "overview",
        title: "Tools for the Current Step",
        intro:
          "Each tool below is designed to help you encounter God in the now, journal honestly, stay accountable, and document patterns AI can help you understand over time.",
        features: [
          {
            title: "Encounter (Prayer)",
            paragraphs: ['Positive affirmation — past tense: "I am healed."'],
            reason:
              "Faith calls things that are not as though they were (Romans 4:17). \"I will be healed\" is hope. \"I am healed\" is faith. The farmer thanks God for the harvest while the seed is still in the ground. Jesus thanked the Father while Lazarus was still dead (John 11:41).",
          },
          {
            title: "Tell Us Now How It Currently Is",
            paragraphs: ["How it's going. Present. Journal it."],
            reason:
              "Your present reality is the bridge between your past story and your future purpose. You cannot cross what you refuse to name. The Spirit meets you where you are — not where you wish you were.",
          },
          {
            title: "Alert Ringer",
            paragraphs: ["Let you know when it should be done. Countdown or stopwatch."],
            reason:
              "The enemy uses procrastination to steal destiny. \"I'll journal later\" becomes \"I'll never journal.\" A gentle alert says: \"Show up for your own healing.\" Five minutes of honest journaling is worth hours of wandering thoughts.",
          },
          {
            title: "Document Your Current",
            paragraphs: ["The more you document, the more AI helps you identify roadblocks."],
            bullets: [
              "Go over them or go under them — but do not let them stop you.",
              "Don't let other people's roadblocks block you — what blocks you often isn't even yours. A parent's criticism from 20 years ago. A pastor's rejection. A friend's doubt. Those are not your roadblocks — but they became your walls.",
            ],
            reason:
              "AI analyzes journal entries across time to detect recurring barriers — the same fear, same excuse, same lie — and brings it to light. Not to condemn. To say: \"This isn't yours. Put it down.\"",
          },
        ],
      },
    ],
    actionRoute: "/journal",
    actionLabel: "Open Journal",
    reviewSectionId: "overview",
  },

  future: {
    stepLabel: "Step 3 — Future",
    title: "Future (Planned)",
    tagline: "Set goals rooted in faith — plan the life you're called to, one step at a time.",
    intro: [
      "Most people plan their future based on fear, trauma, past failures, or the world's expectations. Life Coordination helps you plan based on what God says about who you are — shifting identity from striving to becoming.",
    ],
    sections: [
      {
        id: "overview",
        title: "Planning with Kingdom Logic",
        intro:
          "Future planning in Life Coordination is not wishful thinking. It is faith-informed vision — aligned with Scripture, your identified past, and who God says you are becoming.",
        features: [
          {
            title: "Level 3+ and Above",
            paragraphs: [
              "God's calling for your life, first — then Matthew 6:33: \"But seek first his kingdom and his righteousness, and all these things will be given to you as well.\"",
              "Putting God first before you. Do you love God more; to be his disciple? Do you value and prioritize him first before others, even yourself?",
            ],
          },
          {
            title: "Mark 11:24 (NKJV)",
            paragraphs: [
              "\"Say unto you, What things soever ye desire, when ye pray, believe that ye receive them, ye shall have them.\"",
            ],
            reason:
              "Note the order. BELIEVE you RECEIVE (present tense, invisible realm) → then you SHALL HAVE (future tense, visible manifestation). Most people reverse this. They want to see healing first, then believe. Jesus says believe first, then see. This is the most difficult lesson in the Christian life. It is also the most essential.",
          },
          {
            title: "Planned — How You Want It To Be",
            paragraphs: ["How I want it to be. How I make what I want spring forth."],
            reason:
              "The LC system trains users daily in this counter-intuitive, Kingdom-logic pattern. Without this, faith is just wishful thinking. With this, mountains move.",
          },
          {
            title: "You Helped Us Identify Your Past",
            paragraphs: [
              "So we — with God's help — assist you to align your future.",
              "After aligning yourself with what the Bible says about you.",
            ],
            reason:
              "Most people plan their future based on fear, trauma, past failures, or the world's expectations. \"I'll never be married.\" \"I'll always struggle with this addiction.\" \"I'm not smart enough for that calling.\" We help you plan based on what GOD says about who you are: \"You are a new creation\" (2 Corinthians 5:17). \"You are more than a conqueror\" (Romans 8:37). \"You can do all things through Christ\" (Philippians 4:13). Not \"what do you want to achieve\" but \"who does God say you are, and what does that person do?\"",
          },
        ],
      },
    ],
    actionRoute: "/goals",
    actionLabel: "Set Your Goals",
    reviewSectionId: "overview",
  },

  coordinator: {
    stepLabel: "Step 4 — Coordinator",
    title: "Coordinator",
    tagline: "See past, present, and future in one place — your personal alignment dashboard.",
    intro: [
      "Most people's past, present, and future live in separate boxes. The Coordinator nails them together into one unified journey — weaving your story, journal, goals, conversations, and follow-through into a single aligned path.",
    ],
    sections: [
      {
        id: "overview",
        title: "What the Coordinator Aligns",
        intro:
          "The Coordinator is your personal alignment dashboard — connecting every part of your journey so nothing is wasted and nothing is forgotten.",
        features: [
          {
            title: "Aligns Your Past (Storytelling)",
            paragraphs: ["Your raw story. Your wounds. Your victories. Your testimony."],
            reason:
              "Your past contains clues to your present struggles AND your future calling. Nothing is wasted. Nothing is forgotten.",
          },
          {
            title: "Current Connects with Your Journal",
            paragraphs: [
              "Your present reality. Your daily check-ins. Your honest \"how it's going right now.\"",
            ],
            reason:
              "Today's journal entry is tomorrow's testimony. The Coordinator weaves your present into your past and future.",
          },
          {
            title: "Future",
            paragraphs: ["Your goals. Your dreams. Your \"what I want to become.\""],
            reason:
              "Most people's past, present, and future live in separate boxes. The Coordinator nails them together into one unified journey.",
          },
          {
            title: "Aligns Your Convos",
            paragraphs: ["Purposeful. Directional. Toward your goal."],
            reason:
              "Every conversation either moves you toward your purpose or away from it. The Coordinator helps you see which is which.",
          },
          {
            title: "What I'll Work On",
            paragraphs: ["AI will make sure I follow through."],
            reason:
              "Intention without accountability is just wishful thinking. The world's habit trackers let you fail silently. LC's AI checks in, alerts your accountability partner, and gently persists — not to shame, to shepherd. The Good Shepherd goes after the one who wandered (Luke 15:4).",
          },
        ],
      },
    ],
    actionRoute: "/coordinator-dashboard",
    actionLabel: "Open Coordinator Dashboard",
    reviewSectionId: "overview",
  },

  connect: {
    stepLabel: "Step 5 — Connect",
    title: "Reader Actions",
    tagline: "Meet others on the same path — find stories, guidance, and connection that match where you are.",
    intro: [
      "Connection in Life Coordination is not random noise. It is purposeful — helping you find people and testimonies that match your season, your struggle, and your next step forward.",
    ],
    sections: [
      {
        id: "overview",
        title: "How Connection Works",
        intro:
          "Whether you need community, accountability, or stories from people who have walked a similar path, Connect helps you take the right next step.",
        features: [
          {
            title: "Take the Vertical Selection Vital's Journey",
            bullets: [
              "Tell us your state: Thriving / Persevering / Neutral / Challenged",
              "Select from Work Life Balance (WLB) Categories",
            ],
            reason:
              "Where you are determines what you need. A thriving person needs growth opportunities. A challenged person needs grace and hand-holding. The system adapts.",
          },
          {
            title: "Read Through Various Demographic Stories",
            paragraphs: [
              "Anonymous or unveiled testimonies — easily find stories similar to yours.",
            ],
            reason:
              "When someone has walked your exact path and found freedom, their testimony becomes your roadmap. Search by doctrine, age, state, wound, or sickness.",
          },
        ],
      },
    ],
    actionRoute: "/random-chat",
    actionLabel: "Start Connecting",
    reviewSectionId: "overview",
  },
};

export function getLearnMorePageConfig(pageId: string): LearnMorePageConfig | undefined {
  return JOURNEY_LEARN_MORE_PAGES[pageId];
}

export const JOURNEY_LEARN_MORE_ROUTES: Record<string, string> = {
  "story-tell": "/storytelling/learn-more",
  current: "/journal/learn-more",
  future: "/goals/learn-more",
  coordinator: "/coordinator-dashboard/learn-more",
  connect: "/connect/learn-more",
};
