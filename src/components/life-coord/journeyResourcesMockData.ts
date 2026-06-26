// Mock counselors data based on WLB categories
export const getCounselorsForCategory = (category: string, topic?: string) => {
  const counselors: { [key: string]: any[] } = {
    self: [
      {
        id: "1",
        name: "Pastor Sarah Johnson",
        avatar: "/placeholder.svg",
        specialty: "Anxiety & Depression",
        doctrine: "Baptist",
        available: true,
      },
      {
        id: "2",
        name: "Dr. Michael Chen",
        avatar: "/placeholder.svg",
        specialty: "Identity & Self-Worth",
        doctrine: "Non-denominational",
        available: true,
      },
      {
        id: "3",
        name: "Sister Maria Rodriguez",
        avatar: "/placeholder.svg",
        specialty: "Trauma Recovery",
        doctrine: "Catholic",
        available: false,
      },
    ],
    family: [
      {
        id: "4",
        name: "Pastor David Williams",
        avatar: "/placeholder.svg",
        specialty: "Family Restoration",
        doctrine: "Methodist",
        available: true,
      },
      {
        id: "5",
        name: "Dr. Ruth Thompson",
        avatar: "/placeholder.svg",
        specialty: "Parent-Child Relations",
        doctrine: "Presbyterian",
        available: true,
      },
      {
        id: "6",
        name: "Elder James Brown",
        avatar: "/placeholder.svg",
        specialty: "Marriage Counseling",
        doctrine: "Baptist",
        available: true,
      },
    ],
    career: [
      {
        id: "7",
        name: "Minister Paul Anderson",
        avatar: "/placeholder.svg",
        specialty: "Career Transitions",
        doctrine: "Pentecostal",
        available: true,
      },
      {
        id: "8",
        name: "Coach Rebecca Lee",
        avatar: "/placeholder.svg",
        specialty: "Work-Life Balance",
        doctrine: "Non-denominational",
        available: false,
      },
    ],
    faith: [
      {
        id: "9",
        name: "Pastor Emmanuel Okonkwo",
        avatar: "/placeholder.svg",
        specialty: "Discipleship",
        doctrine: "Evangelical",
        available: true,
      },
      {
        id: "10",
        name: "Sister Grace Kim",
        avatar: "/placeholder.svg",
        specialty: "Prayer & Fasting",
        doctrine: "Methodist",
        available: true,
      },
    ],
    finance: [
      {
        id: "11",
        name: "Deacon Robert Taylor",
        avatar: "/placeholder.svg",
        specialty: "Biblical Stewardship",
        doctrine: "Baptist",
        available: true,
      },
      {
        id: "12",
        name: "Minister Lisa White",
        avatar: "/placeholder.svg",
        specialty: "Debt Freedom",
        doctrine: "Non-denominational",
        available: true,
      },
    ],
  };

  return counselors[category] || counselors.self;
};

// Mock groups/forums based on selections
export const getSphereContent = (category: string, topic?: string) => {
  return {
    groups: [
      {
        id: "g1",
        name: `${category.toUpperCase()} Support Group`,
        members: 234,
        type: "group",
      },
      {
        id: "g2",
        name: `Overcoming ${topic || category}`,
        members: 156,
        type: "group",
      },
    ],
    forums: [
      {
        id: "f1",
        name: `${category.toUpperCase()} Discussion`,
        posts: 89,
        type: "forum",
      },
      { id: "f2", name: `${topic || category} Q&A`, posts: 45, type: "forum" },
    ],
    articles: [
      {
        id: "a1",
        title: `How to Navigate ${topic || category}`,
        author: "Pastor J. Smith",
        type: "article",
      },
      {
        id: "a2",
        title: `Biblical Perspective on ${topic || category}`,
        author: "Dr. M. Williams",
        type: "article",
      },
    ],
  };
};