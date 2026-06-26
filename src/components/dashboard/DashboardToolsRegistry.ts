export interface DashboardTool {
  id: string;
  label: string;
  icon: string;
  summary: string;
  route?: string;
}

export interface PanelConfig {
  id: string;
  toolId: string;
  title: string;
}

// Legacy compat
export interface DashboardBoxItem {
  id: string;
  toolId: string;
  title: string;
  width: number;
  height: number;
}

export const DASHBOARD_TOOLS: DashboardTool[] = [
  { id: "jetsi", label: "JetSi (Video Chat)", icon: "📹", summary: "Purpose match and live video space.", route: "/jetsi" },
  { id: "perspectives", label: "Perspectives (6 Views)", icon: "👁️", summary: "Bible, BOC, Good, AI, Bad, Reframe." },
  { id: "journey", label: "Register 🧭 Journey Orientation", icon: "🧭", summary: "Start the guided member journey." },
  { id: "timelapse", label: "Time Lapse's", icon: "⏱️", summary: "Countdowns, reminders, and timers." },
  { id: "storytelling", label: "Story (Past)", icon: "📖", summary: "Chapter-based story reflections.", route: "/storytelling" },
  { id: "goals", label: "Future – Mark 11:24", icon: "🎯", summary: "What you are praying toward.", route: "/goals" },
  { id: "journaling", label: "Journaling (Current)", icon: "📝", summary: "Capture how life is going right now.", route: "/journal" },
  { id: "encounter", label: "Encounter (Prayer)", icon: "🙏", summary: "Prayer and positive affirmation." },
  { id: "coordinator", label: "Coordinator", icon: "🧩", summary: "Past, present, future alignment.", route: "/coordinator-dashboard" },
  { id: "state-selector", label: "State", icon: "🌿", summary: "Thriving, Bridge-to-Thrive, Neutral, Challenged." },
  { id: "wlb-spirit", label: "WLB – Spirit", icon: "🕊️", summary: "Spirit-focused work-life balance." },
  { id: "wlb-soul", label: "WLB – Soul", icon: "💭", summary: "Soul-focused work-life balance." },
  { id: "wlb-body", label: "WLB – Body", icon: "🏃", summary: "Body, health, A–Z healing topics." },
  { id: "wlb-environment", label: "WLB – Environment", icon: "🌍", summary: "Environment and influences." },
  { id: "wlb-family", label: "WLB – Family", icon: "👨‍👩‍👧‍👦", summary: "Family, relatives, acquaintances." },
  { id: "wlb-career", label: "WLB – Career & Finance", icon: "💼", summary: "Career, honesty, finance." },
  { id: "bible", label: "Bible Foundation", icon: "📖", summary: "Bible versions, notes, testimonies.", route: "/bible" },
  { id: "step-devotionals", label: "Step Devotionals", icon: "📿", summary: "Guided devotionals by topic.", route: "/step-devotionals" },
  { id: "series", label: "Series", icon: "📚", summary: "Long-form written, audio, video series." },
  { id: "reflections", label: "Reflections", icon: "🪞", summary: "Scripture-based prompts." },
  { id: "intercession", label: "Spiritual Intercession", icon: "✝️", summary: "Level 5 spirit integration." },
  { id: "practice", label: "Practice (Do Unto Others)", icon: "🤝", summary: "Real-life action steps." },
  { id: "outdoors", label: "Outdoors", icon: "🌳", summary: "Outdoor rhythms and lifestyle.", route: "/outdoors" },
  { id: "accountability", label: "Accountability Partner's", icon: "🤲", summary: "Accountability relationships." },
  { id: "stream-room", label: "A-Z Stream Room", icon: "🎙️", summary: "Live rooms and streaming." },
  { id: "random-chat", label: "Stranger Omegle Clone", icon: "🎲", summary: "Meet someone new.", route: "/random-chat" },
  { id: "live-stream", label: "Live Stream", icon: "📡", summary: "Go live in real time.", route: "/live-streams" },
  { id: "private-chat", label: "Private Chats", icon: "🔒", summary: "1:1 conversation.", route: "/messages" },
  { id: "groups", label: "Live Groups", icon: "👥", summary: "Live groups and notes.", route: "/groups" },
  { id: "periodics", label: "Periodic's (Habit Tracker)", icon: "🔁", summary: "Recurring reminders." },
  { id: "sphere", label: "Sphere", icon: "🌐", summary: "Community, groups, forums.", route: "/sphere" },
  { id: "advisory", label: "Advisory Teacher", icon: "👨‍🏫", summary: "Trusted teachers and advisors." },
  { id: "counselor", label: "Counselor", icon: "🩺", summary: "Human counselor support." },
  { id: "ai-assistant", label: "AI Assistant", icon: "🤖", summary: "AI support and prompts.", route: "/ai-assistant" },
  { id: "listen-in", label: "Listen-In", icon: "👂", summary: "Voice and behavior input." },
  { id: "devices", label: "Devices", icon: "📱", summary: "Cross-device sync." },
  { id: "check-in", label: "Check-In", icon: "✅", summary: "Mood and growth check-ins." },
  { id: "gadgets", label: "Gadget's", icon: "⚙️", summary: "Hardware tools.", route: "/gadgets" },
  { id: "dashboard-scores", label: "Dashboard Scores", icon: "📊", summary: "2D/3D scorecards." },
  { id: "testimonials", label: "Testimonial's", icon: "🌟", summary: "Tagged testimony discovery." },
  { id: "sso", label: "SSO", icon: "🔑", summary: "Single sign-on." },
  { id: "tithings", label: "Tithing", icon: "💰", summary: "Giving and generosity.", route: "/tithings" },
  { id: "directory", label: "Directory", icon: "📇", summary: "People and services." },
  { id: "career", label: "Career", icon: "💼", summary: "Career and work.", route: "/work" },
  { id: "remote-freelance", label: "Remote Freelance", icon: "🌐", summary: "Remote work.", route: "/work/freelance" },
  { id: "life-leverage", label: "Life Leverage", icon: "🔧", summary: "Service marketplace.", route: "/life-leverage" },
  { id: "re-network", label: "RE Network", icon: "🏘️", summary: "Real estate network.", route: "/re-network" },
  { id: "employer-connections", label: "Employer Connection's", icon: "🤝", summary: "Employer insight tools." },
  { id: "events", label: "Event Calendar", icon: "📅", summary: "Events and planning.", route: "/events" },
  { id: "field-trips", label: "Field Trip's", icon: "⛺", summary: "Trips and camps." },
  { id: "real-estate", label: "Real Estate", icon: "🏠", summary: "Property tools." },
  { id: "dating", label: "Dating", icon: "💕", summary: "Relationship tools.", route: "/soul-connect" },
  { id: "pets", label: "Pets & Exotic's", icon: "🐾", summary: "Pet community." },
  { id: "people", label: "People", icon: "🫂", summary: "People discovery." },
  { id: "ecommerce", label: "E-Commerce", icon: "🛒", summary: "Storefronts and products.", route: "/marketplace" },
  { id: "merchandise", label: "Our Merchandise", icon: "🛍️", summary: "Branded products." },
  { id: "shopify-plugin", label: "Shopify Plug In", icon: "🔌", summary: "Store integrations." },
  { id: "app-store", label: "App Store", icon: "📲", summary: "App ecosystem.", route: "/app-store" },
  { id: "communications", label: "Communication's", icon: "💬", summary: "Messaging and calls.", route: "/communications" },
  { id: "video-conference", label: "Video-Conferencing", icon: "🖥️", summary: "Meetings and rooms.", route: "/video-conferencing" },
  { id: "remote-access", label: "Remote", icon: "🖲️", summary: "Remote tools.", route: "/remote-access" },
  { id: "videos", label: "Video YouTube Alt", icon: "🎬", summary: "Video publishing.", route: "/videos" },
  { id: "office", label: "Office", icon: "📁", summary: "Docs and spreadsheets.", route: "/office" },
  { id: "document", label: "Doc Creation", icon: "📄", summary: "Create documents.", route: "/document" },
  { id: "e-sign", label: "E-Sign", icon: "✍️", summary: "Digital signing.", route: "/e-sign" },
  { id: "voting", label: "Voting", icon: "🗳️", summary: "Community voting.", route: "/voting" },
  { id: "maps", label: "Map's", icon: "🗺️", summary: "Locations and discovery.", route: "/maps" },
  { id: "note-sync", label: "Note-Sync", icon: "🗒️", summary: "Synchronized notes.", route: "/note-sync" },
  { id: "calendar-sync", label: "Calendar-Sync", icon: "🗓️", summary: "Calendar sync.", route: "/calendar-sync" },
  { id: "messenger-sync", label: "Messenger-Sync", icon: "💌", summary: "Linked messaging." },
  { id: "notifications", label: "Notification's-Sync", icon: "🔔", summary: "Unified notifications.", route: "/notifications" },
  { id: "crm", label: "CRM", icon: "🧾", summary: "Contact management." },
  { id: "cms", label: "CMS", icon: "🧱", summary: "Content management." },
  { id: "email", label: "Email", icon: "📧", summary: "Email communication.", route: "/email" },
  { id: "treasury", label: "Treasury", icon: "🏦", summary: "Finance and oversight.", route: "/treasury" },
  { id: "donations", label: "Donation's", icon: "❤️", summary: "Donation flows.", route: "/donations" },
  { id: "banking", label: "Banking System", icon: "🏧", summary: "Banking tools.", route: "/banking" },
  { id: "news", label: "New's", icon: "📰", summary: "News and updates.", route: "/news" },
  { id: "automation", label: "Automation's", icon: "⚡", summary: "Automated workflows.", route: "/automation" },
  { id: "software", label: "Software's", icon: "💻", summary: "Software tools." },
  { id: "hosting", label: "Hosting", icon: "🛰️", summary: "Hosting and deployment." },
  { id: "analytics", label: "Analytic's", icon: "📈", summary: "Data insights." },
  { id: "drive", label: "Drive", icon: "☁️", summary: "File storage.", route: "/drive" },
  { id: "cloud", label: "Cloud", icon: "☁️", summary: "Cloud systems." },
  { id: "satellite-cloud", label: "Satellite Cloud", icon: "🛰️", summary: "Edge cloud systems.", route: "/satellite-cloud" },
  { id: "data-bank", label: "Data-Bank", icon: "🗄️", summary: "Knowledge and retrieval." },
];

export function getToolById(id: string): DashboardTool | undefined {
  return DASHBOARD_TOOLS.find((t) => t.id === id);
}

export const DEFAULT_PANEL_LAYOUT: PanelConfig[] = [
  { id: "p-jetsi", toolId: "jetsi", title: "JetSi (Video Chat)" },
  { id: "p-perspectives", toolId: "perspectives", title: "Perspectives (6 Views)" },
  { id: "p-journaling", toolId: "journaling", title: "Journaling (Current)" },
  { id: "p-goals", toolId: "goals", title: "Future – Mark 11:24" },
];

export function serializePanelLayout(panels: PanelConfig[]): string[] {
  return panels.map((p) => JSON.stringify(p));
}

export function deserializePanelLayout(raw: string[] | null | undefined): PanelConfig[] {
  if (!raw?.length) return DEFAULT_PANEL_LAYOUT;
  return raw.map((entry) => {
    try {
      const parsed = JSON.parse(entry);
      if (!parsed?.toolId) throw new Error("legacy");
      const tool = getToolById(parsed.toolId);
      return {
        id: parsed.id || crypto.randomUUID(),
        toolId: parsed.toolId,
        title: parsed.title || tool?.label || parsed.toolId,
      };
    } catch {
      return { id: crypto.randomUUID(), toolId: entry, title: getToolById(entry)?.label || entry };
    }
  });
}

// Legacy exports for backward compat
export const DEFAULT_BOXES: DashboardBoxItem[] = [];
export function createDashboardBox(toolId: string): DashboardBoxItem {
  return { id: crypto.randomUUID(), toolId, title: getToolById(toolId)?.label ?? toolId, width: 360, height: 280 };
}
export function serializeDashboardBoxes(boxes: DashboardBoxItem[]): string[] {
  return boxes.map((b) => JSON.stringify(b));
}
export function deserializeDashboardBoxes(raw: string[] | null | undefined): DashboardBoxItem[] {
  return [];
}
