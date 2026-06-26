import type { LucideIcon } from "lucide-react";
import {
  Heart,
  Briefcase,
  DollarSign,
  Users,
  UserCircle,
  UserPlus,
  Scale,
  Leaf,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  BookMarked,
  Lightbulb,
  Target,
  Calendar,
  Activity,
  Mic,
  Sparkles,
  Mail,
  FileText,
  NotebookPen,
  MessageCircle,
  Bell,
  LayoutDashboard,
  Info,
  Wind,
  HandCoins,
  Vote,
  User,
  Compass,
  Notebook,
} from "lucide-react";
import type { ModuleStatus } from "@/constants/futureModules";

export type CoordinatorNavItem = {
  label: string;
  path: string;
  icon: LucideIcon;
  action?: "note-sync";
  moduleStatus?: ModuleStatus;
};

export type CoordinatorNavSection = {
  id: string;
  title: string;
  items: CoordinatorNavItem[];
  defaultOpen?: boolean;
};

export const coordinatorLifeAreas: CoordinatorNavItem[] = [
  { label: "Story", path: "/storytelling", icon: BookOpen },
  { label: "Spirit", path: "/spirit", icon: Wind, moduleStatus: "coming-soon" },
  { label: "Soul", path: "/soul", icon: Heart, moduleStatus: "coming-soon" },
  { label: "Body", path: "/body", icon: Activity, moduleStatus: "coming-soon" },
  { label: "Career", path: "/career", icon: Briefcase, moduleStatus: "early-access" },
  { label: "Finance", path: "/finance", icon: DollarSign, moduleStatus: "coming-soon" },
  { label: "Family", path: "/family", icon: Users, moduleStatus: "coming-soon" },
  { label: "Relative", path: "/relative", icon: UserCircle, moduleStatus: "coming-soon" },
  { label: "Acquaintances", path: "/acquaintances", icon: UserPlus, moduleStatus: "coming-soon" },
  { label: "Advocate", path: "/advocate", icon: Scale, moduleStatus: "coming-soon" },
  { label: "Environment", path: "/environment", icon: Leaf, moduleStatus: "coming-soon" },
  { label: "Life School", path: "/life-school", icon: GraduationCap, moduleStatus: "coming-soon" },
  { label: "Bible", path: "/bible", icon: BookOpen },
  { label: "Accountability", path: "/accountability", icon: ShieldCheck, moduleStatus: "coming-soon" },
  { label: "Learn", path: "/learn", icon: BookMarked },
  { label: "Reflections", path: "/reflections", icon: Lightbulb, moduleStatus: "coming-soon" },
  { label: "Practices", path: "/practices", icon: Target, moduleStatus: "coming-soon" },
  { label: "Periodics", path: "/periodics", icon: Calendar, moduleStatus: "coming-soon" },
  { label: "BP", path: "/bp", icon: Activity, moduleStatus: "coming-soon" },
  { label: "Testimonies", path: "/a-z-live-testimonies", icon: Mic, moduleStatus: "coming-soon" },
  { label: "AI", path: "/ai", icon: Sparkles, moduleStatus: "coming-soon" },
  { label: "Contact", path: "/contacto", icon: Mail, moduleStatus: "coming-soon" },
];

export const coordinatorSyncTools: CoordinatorNavItem[] = [
  { label: "Bible Sync", path: "/bible-sync", icon: BookOpen },
  { label: "Note Sync", path: "/note-sync", icon: FileText, action: "note-sync" },
  { label: "Journal Sync", path: "/journal-sync", icon: NotebookPen },
  { label: "Calendar Sync", path: "/calendar-sync", icon: Calendar },
  { label: "Message Sync", path: "/message-sync", icon: MessageCircle },
  { label: "Notification Sync", path: "/notification-sync", icon: Bell },
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Info Box", path: "/info-box", icon: Info },
];

export const coordinatorQuickActions: CoordinatorNavItem[] = [
  { label: "Notes", path: "/note-sync", icon: Notebook, action: "note-sync" },
  { label: "Tithe", path: "/crowdfunding", icon: HandCoins },
  { label: "Messages", path: "/messages", icon: MessageCircle },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Voting", path: "/voting", icon: Vote },
  { label: "Journal", path: "/journal", icon: NotebookPen },
  { label: "Goals", path: "/goals", icon: Target },
  { label: "Life Balance", path: "/balance", icon: Compass },
];

export const coordinatorAccountItems: CoordinatorNavItem[] = [
  { label: "My Dashboard", path: "/coordinator-dashboard", icon: LayoutDashboard },
  { label: "Profile", path: "/profile", icon: User },
];
