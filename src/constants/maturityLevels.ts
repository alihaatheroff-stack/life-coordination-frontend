export interface MaturityLevel {
  level: number;
  emoji: string;
  title: string;
  subtitle?: string;
  description: string;
  scripture?: string;
  gradient: string;
}

export const MATURITY_LEVELS: MaturityLevel[] = [
  {
    level: 1,
    emoji: "🧹",
    title: "DETOX SECULAR",
    subtitle: "Purifying soul, toward transformation.",
    description:
      "When The Church has built the alternative, feature, platform, (environment), I will join The Church alternative. Toward transformation.",
    gradient: "from-purple-500/10 to-violet-600/5",
  },
  {
    level: 2,
    emoji: "🔍",
    title: "EXPLORE JESUS",
    description: "I will explore walking with Christ Jesus journey.",
    gradient: "from-blue-500/10 to-cyan-600/5",
  },
  {
    level: 3,
    emoji: "✝️",
    title: "ACCEPTING JESUS",
    description:
      "Based on my Exploration I declare Jesus Christ my Lord and Savior. I repent of my listed sins. I am ready to be baptized. Which means according adapt, abandon, so and so.",
    gradient: "from-red-500/10 to-rose-600/5",
  },
  {
    level: 4,
    emoji: "🔥",
    title: "DELIVERANCE",
    description:
      "I am now walking and receiving full freedom in Christ, every chain, stronghold, of soul, broken.",
    gradient: "from-orange-500/10 to-amber-600/5",
  },
  {
    level: 5,
    emoji: "🙏",
    title: "WARRIOR",
    description: "I am committed to participate as an engine of this revolution.",
    gradient: "from-indigo-500/10 to-blue-600/5",
  },
  {
    level: 6,
    emoji: "📢",
    title: "EVANGELIST",
    description:
      "I will share Gospel and my testimony of Jesus Christ, leading others to salvation.",
    gradient: "from-emerald-500/10 to-green-600/5",
  },
  {
    level: 7,
    emoji: "🤝",
    title: "BUILDER",
    description:
      "I actively build, serve, in spiritual community, sharing life, gifts, resources with fellow believers. Become, father, mother, brother, sister, to the orphaned.",
    gradient: "from-teal-500/10 to-cyan-600/5",
  },
  {
    level: 8,
    emoji: "🌎",
    title: "INFLUENCER",
    description:
      "I work to transform culture by creating, supporting, God-honoring businesses, media, art.",
    gradient: "from-sky-500/10 to-blue-600/5",
  },
  {
    level: 9,
    emoji: "👑",
    title: "LEAD",
    description:
      "I accept call to disciple others, provide Godly leadership within Body Of Christ (BOC).",
    gradient: "from-amber-500/10 to-yellow-600/5",
  },
  {
    level: 10,
    emoji: "⚔️",
    title: "ULTIMATE SURRENDER",
    description:
      "I surrender all. Of life, possessions, relationships. Becoming secondary to my total devotion to God's Kingdom. I am the full-time soldier in God's army.",
    gradient: "from-primary/10 to-primary/5",
  },
];
