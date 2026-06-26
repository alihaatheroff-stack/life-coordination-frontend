export type LCDocTemplateId = "blank" | "resume" | "letter" | "report" | "proposal" | "notes" | "story";

export type LCDocMeta = {
  kind?: "story_chapter" | "story_perspective";
  perspectiveKey?: string;
  chapterId?: string;
  driveFolderId?: string;
  writerChapterId?: string;
};

export type LCDocContent = {
  html?: string;
  text?: string;
  meta?: LCDocMeta;
};

export type LCDocTemplate = {
  id: LCDocTemplateId;
  name: string;
  icon: string;
  title: string;
  html: string;
};

export const LC_DOC_TEMPLATES: LCDocTemplate[] = [
  {
    id: "blank",
    name: "Blank Document",
    icon: "+",
    title: "Untitled Document",
    html: "",
  },
  {
    id: "story",
    name: "Story Chapter",
    icon: "📖",
    title: "Untitled Story Chapter",
    html: `<p><em>Begin writing your story here...</em></p>`,
  },
  {
    id: "notes",
    name: "Notes",
    icon: "📝",
    title: "Meeting Notes",
    html: `<h1>Meeting Notes</h1>
<p><strong>Date:</strong> <br/><strong>Attendees:</strong> </p>
<h2>Agenda</h2>
<ul><li></li><li></li></ul>
<h2>Discussion</h2>
<p></p>
<h2>Action Items</h2>
<ul><li></li></ul>`,
  },
  {
    id: "resume",
    name: "Resume",
    icon: "📄",
    title: "Resume",
    html: `<h1 style="text-align:center">Your Name</h1>
<p style="text-align:center">email@example.com | (555) 555-5555 | City, State</p>
<h2>Summary</h2>
<p>Write a brief professional summary here.</p>
<h2>Experience</h2>
<p><strong>Job Title</strong> — Company Name<br/>Dates<br/>Describe your impact and responsibilities.</p>
<h2>Education</h2>
<p><strong>Degree</strong> — School Name<br/>Year</p>
<h2>Skills</h2>
<ul><li>Skill one</li><li>Skill two</li><li>Skill three</li></ul>`,
  },
  {
    id: "letter",
    name: "Letter",
    icon: "✉️",
    title: "Letter",
    html: `<p>Your Name<br/>Your Address<br/>City, State ZIP</p>
<p>Date</p>
<p>Recipient Name<br/>Organization<br/>Address</p>
<p>Dear [Name],</p>
<p>Write your letter here.</p>
<p>Sincerely,<br/>Your Name</p>`,
  },
  {
    id: "report",
    name: "Report",
    icon: "📊",
    title: "Report",
    html: `<h1 style="text-align:center">Report Title</h1>
<p style="text-align:center">Prepared by Your Name</p>
<h2>Executive Summary</h2>
<p>Summarize the key findings and recommendations.</p>
<h2>Background</h2>
<p>Provide context for this report.</p>
<h2>Findings</h2>
<p>Document your main findings here.</p>
<h2>Recommendations</h2>
<p>List recommended next steps.</p>`,
  },
  {
    id: "proposal",
    name: "Proposal",
    icon: "📋",
    title: "Proposal",
    html: `<h1>Project Proposal</h1>
<h2>Overview</h2>
<p>Describe the opportunity or problem.</p>
<h2>Objectives</h2>
<ul><li>Objective one</li><li>Objective two</li></ul>
<h2>Plan</h2>
<p>Outline the proposed approach and timeline.</p>
<h2>Budget</h2>
<p>Summarize expected costs.</p>`,
  },
];

export function getDocPreviewText(content: unknown): string {
  if (!content || typeof content !== "object") return "Empty document";

  const record = content as { text?: string; html?: string };
  if (record.text?.trim()) return record.text.trim();
  if (record.html?.trim()) {
    return record.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  return "Empty document";
}

export function buildDocContent(html: string, meta?: LCDocMeta): LCDocContent {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return meta ? { html, text, meta } : { html, text };
}

export function buildStoryChapterContent(html: string, extra?: Partial<LCDocMeta>): LCDocContent {
  return buildDocContent(html, {
    kind: "story_chapter",
    ...extra,
  });
}

export function isStoryChapterContent(content: unknown): boolean {
  if (!content || typeof content !== "object") return false;
  return (content as LCDocContent).meta?.kind === "story_chapter";
}

export function readDocMeta(content: unknown): LCDocMeta | undefined {
  if (!content || typeof content !== "object") return undefined;
  return (content as LCDocContent).meta;
}
