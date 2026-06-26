import {
  Users, Heart, Globe, BookOpen, Coffee, HeartHandshake,
} from "lucide-react";
import meetPeopleHero from "@/assets/meet-people-hero.jpg";
import videoChatConnection from "@/assets/video-chat-connection.jpg";
import prayerGroupVideo from "@/assets/prayer-group-video.jpg";
import videoChatWoman from "@/assets/video-chat-woman.jpg";
import videoChatMan from "@/assets/video-chat-man.jpg";
import intergenerationalChat from "@/assets/intergenerational-chat.jpg";

// Mock testimonials - Online first-time meetings
export const testimonials = [
  {
    name: "Sarah M.",
    location: "Austin, TX",
    image: videoChatWoman,
    quote: "We met online through random chat and discovered we're both passionate about missions. Now we're planning a ministry trip together!",
    matchType: "Perfect Match",
    rating: 5,
    connectionType: "Online First Meeting"
  },
  {
    name: "David K.",
    location: "London, UK",
    image: videoChatMan,
    quote: "As a new believer, I was nervous about random chat. My first connection was with a pastor who became my virtual mentor. Changed my life!",
    matchType: "Strong Match",
    rating: 5,
    connectionType: "Mentorship Connection"
  },
  {
    name: "Grace O.",
    location: "Lagos, Nigeria",
    image: videoChatWoman,
    quote: "I found my prayer partner here! We've never met in person but pray together every morning on video call. God is so faithful!",
    matchType: "Perfect Match",
    rating: 5,
    connectionType: "Prayer Partnership"
  }
];

// Featured online connection types
export const featuredConnections = [
  {
    title: "Prayer Partners",
    subtitle: "Find someone to pray with online",
    image: prayerGroupVideo,
    gradient: "from-blue-500/80 to-indigo-600/80",
    badge: "Most Popular",
    icon: HeartHandshake
  },
  {
    title: "Cross-Cultural",
    subtitle: "Connect across nations virtually",
    image: meetPeopleHero,
    gradient: "from-green-500/80 to-emerald-600/80",
    badge: "40+ Countries",
    icon: Globe
  },
  {
    title: "Mentorship",
    subtitle: "Learn from experienced believers",
    image: intergenerationalChat,
    gradient: "from-purple-500/80 to-violet-600/80",
    badge: "Growth",
    icon: BookOpen
  },
  {
    title: "Fellowship",
    subtitle: "Casual faith conversations",
    image: videoChatConnection,
    gradient: "from-orange-500/80 to-amber-600/80",
    badge: "Community",
    icon: Coffee
  }
];

// Online users mock with more details
export const onlineNow = [
  { name: "Maria", country: "Brazil", maturity: 8, online: true, avatar: "🙏", interests: ["Worship", "Prayer"] },
  { name: "James", country: "USA", maturity: 6, online: true, avatar: "📖", interests: ["Bible Study", "Youth"] },
  { name: "Esther", country: "Ghana", maturity: 9, online: true, avatar: "✝️", interests: ["Missions", "Evangelism"] },
  { name: "Peter", country: "Germany", maturity: 7, online: true, avatar: "🎵", interests: ["Music", "Praise"] },
  { name: "Ruth", country: "Philippines", maturity: 5, online: true, avatar: "💖", interests: ["Women's Ministry"] },
  { name: "John", country: "Canada", maturity: 8, online: true, avatar: "🕊️", interests: ["Counseling", "Healing"] },
];

// Mock Sphere friends for invite feature
export const sphereFriends = [
  { id: "1", name: "Anna Thompson", username: "@anna_t", avatar: "👩", online: true, relation: "Family" },
  { id: "2", name: "Marcus Chen", username: "@marcus_c", avatar: "👨", online: true, relation: "Acquaintance" },
  { id: "3", name: "Rebecca Joy", username: "@becca_joy", avatar: "👧", online: false, relation: "Church" },
  { id: "4", name: "Daniel Wright", username: "@dan_w", avatar: "🧑", online: true, relation: "Friend" },
  { id: "5", name: "Sofia Martinez", username: "@sofia_m", avatar: "👩", online: true, relation: "Relative" },
];

// How online meets complements dating
export const soulConnectIntegration = [
  {
    title: "Start as Strangers",
    description: "Meet through AI-matched random chat. No pressure, just conversation.",
    icon: Users,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10"
  },
  {
    title: "Discover Compatibility",
    description: "Find someone special? Check their SoulConnect profile for deeper compatibility.",
    icon: Heart,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10"
  },
  {
    title: "Move to Dating",
    description: "Ready for more? Transition your connection to SoulConnect dating platform.",
    icon: HeartHandshake,
    color: "text-red-500",
    bgColor: "bg-red-500/10"
  }
];

