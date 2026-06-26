import type { LCDocMeta } from "@/services/lcDocsService";
import type { WriterChapter } from "@/services/lcChapterService";

export type StoryPerspectiveKey =
  | "bible"
  | "boc"
  | "good"
  | "ai_take"
  | "resentment"
  | "bad"
  | "readers_take"
  | "now_what"
  | "reframe";

export type StoryPerspectiveDriveFile = {
  key: StoryPerspectiveKey;
  title: string;
  source: "ai" | "user";
};

export const STORY_PERSPECTIVE_DRIVE_FILES: StoryPerspectiveDriveFile[] = [
  { key: "bible", title: "02 — Bible Perspective", source: "ai" },
  { key: "boc", title: "03 — Body of Christ (BOC)", source: "ai" },
  { key: "good", title: "04 — Good", source: "ai" },
  { key: "ai_take", title: "05 — AI's Take", source: "ai" },
  { key: "resentment", title: "06 — Resentment & Forgiveness", source: "ai" },
  { key: "bad", title: "07 — Bad / Harmful", source: "ai" },
  { key: "readers_take", title: "08 — Reader's Take", source: "user" },
  { key: "now_what", title: "09 — Now What", source: "user" },
  { key: "reframe", title: "10 — Re-frame (Me)", source: "user" },
];

export type UserStoryPerspectives = {
  readers_take?: string;
  now_what?: string;
  reframe?: string;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function asString(value: unknown): string {
  if (typeof value === "string") return value;
  if (value == null) return "";
  if (Array.isArray(value)) {
    return value.map((item) => asString(item)).filter(Boolean).join(", ");
  }
  if (typeof value === "object") return JSON.stringify(value, null, 2);
  return String(value);
}

/** Read API fields in camelCase (gateway) or snake_case (legacy). */
function chapterField(chapter: WriterChapter, ...keys: string[]): unknown {
  for (const key of keys) {
    const value = chapter[key];
    if (value != null && value !== "") return value;
  }
  return undefined;
}

function paragraph(text: string) {
  if (!text.trim()) return "";
  return `<p>${text.replace(/\n/g, "<br/>")}</p>`;
}

function section(title: string, body: string) {
  if (!body.trim()) return "";
  return `<h2>${title}</h2>${body}`;
}

function listOrParagraph(value: unknown): string {
  if (Array.isArray(value)) {
    const items = value.map((v) => asString(v)).filter(Boolean);
    if (!items.length) return "";
    return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  }
  return paragraph(asString(value));
}

export function formatBiblePerspectiveHtml(chapter: WriterChapter): string {
  const verses = chapterField(chapter, "bibleVerses", "bible_verses");
  const verseList = Array.isArray(verses)
    ? `<ul>${verses.map((v) => `<li>${asString(v)}</li>`).join("")}</ul>`
    : paragraph(asString(verses));

  return [
    section(
      "Scripture",
      paragraph(
        asString(
          chapterField(
            chapter,
            "biblePerspective",
            "bible_perspective",
            "scripture_text"
          )
        )
      )
    ),
    verseList,
    section(
      "Reflection",
      paragraph(asString(chapterField(chapter, "bibleReflection", "bible_reflection", "reflection")))
    ),
  ]
    .filter(Boolean)
    .join("");
}

export function formatBocPerspectiveHtml(chapter: WriterChapter): string {
  const denom = asRecord(
    chapterField(chapter, "bocDenominationSpecific", "boc_denomination_specific")
  );
  const denomHtml = Object.entries(denom)
    .map(([name, text]) => section(name, paragraph(asString(text))))
    .join("");

  return [
    section(
      "Primary perspective",
      paragraph(asString(chapterField(chapter, "bocPerspective", "boc_perspective")))
    ),
    denomHtml,
  ]
    .filter(Boolean)
    .join("");
}

export function formatGoodPerspectiveHtml(chapter: WriterChapter): string {
  const contrast = asRecord(
    chapterField(chapter, "goodBiblicalVsIntellectual", "good_biblical_vs_intellectual")
  );
  const helpful = chapterField(chapter, "goodHelpfulElements", "good_helpful_elements");

  return [
    section("Helpful elements", listOrParagraph(helpful)),
    section(
      "What the world says",
      paragraph(asString(contrast.world_says ?? chapterField(chapter, "goodWorldSays", "good_world_says")))
    ),
    section(
      "What the Bible says",
      paragraph(asString(contrast.bible_says ?? chapterField(chapter, "goodBibleSays", "good_bible_says")))
    ),
    section("Warning", paragraph(asString(chapterField(chapter, "goodWarning", "good_warning")))),
  ]
    .filter(Boolean)
    .join("");
}

export function formatAiTakePerspectiveHtml(chapter: WriterChapter): string {
  const patterns = chapterField(chapter, "aiPatternMatches", "ai_pattern_matches");
  let patternHtml = "";
  if (Array.isArray(patterns)) {
    patternHtml = `<ul>${patterns.map((p) => `<li>${asString(p)}</li>`).join("")}</ul>`;
  } else if (patterns && typeof patterns === "object") {
    patternHtml = Object.entries(asRecord(patterns))
      .map(([label, items]) => {
        const list = Array.isArray(items)
          ? items.map((p) => `<li>${asString(p)}</li>`).join("")
          : `<li>${asString(items)}</li>`;
        return section(label.replace(/_/g, " "), `<ul>${list}</ul>`);
      })
      .join("");
  } else {
    patternHtml = paragraph(asString(patterns));
  }

  return [
    section("AI's take", paragraph(asString(chapterField(chapter, "aiTake", "ai_take")))),
    patternHtml,
  ]
    .filter(Boolean)
    .join("");
}

export function formatResentmentPerspectiveHtml(chapter: WriterChapter): string {
  return [
    section(
      "Analysis",
      paragraph(asString(chapterField(chapter, "resentmentAiAnalysis", "resentment_ai_analysis")))
    ),
    section(
      "Accountability",
      paragraph(
        asString(
          chapterField(
            chapter,
            "resentmentAccountabilityFeedback",
            "resentment_accountability_feedback"
          )
        )
      )
    ),
  ]
    .filter(Boolean)
    .join("");
}

export function formatBadPerspectiveHtml(chapter: WriterChapter): string {
  const harmful = chapterField(chapter, "badHarmfulElements", "bad_harmful_elements");

  return [
    section("Harmful elements", listOrParagraph(harmful)),
    section(
      "World philosophy",
      paragraph(asString(chapterField(chapter, "badWorldPhilosophy", "bad_world_philosophy")))
    ),
    section(
      "Biblical truth",
      paragraph(
        asString(
          chapterField(
            chapter,
            "badBiblicalTruthLight",
            "bad_biblical_truth_light",
            "bad_biblical_truth"
          )
        )
      )
    ),
  ]
    .filter(Boolean)
    .join("");
}

export function formatUserPerspectiveHtml(key: StoryPerspectiveKey, text: string): string {
  if (!text.trim()) {
    return "<p><em>Add your reflection in the story chapter editor, then submit again to update this file.</em></p>";
  }
  return paragraph(text);
}

export function formatReframeUserHtml(chapter: WriterChapter, fallback?: string): string {
  const thought = asString(
    chapterField(chapter, "reframeWhatIThought", "reframe_what_i_thought")
  );
  const knowNow = asString(
    chapterField(chapter, "reframeWhatIThinkNow", "reframe_what_i_think_now", "reframeWhatIKnowNow")
  );
  const shift = asString(chapterField(chapter, "reframeTheShift", "reframe_the_shift"));
  if (thought || knowNow || shift) {
    return [
      section("What I thought then", paragraph(thought)),
      section("What I think now", paragraph(knowNow)),
      section("The shift", paragraph(shift)),
    ].join("");
  }
  return formatUserPerspectiveHtml("reframe", fallback ?? "");
}

function formatReadersTakeHtml(chapter: WriterChapter, fallback?: string): string {
  const parts = [
    section(
      "What you could get",
      paragraph(
        asString(
          chapterField(chapter, "readersTakeWhatYouCouldGet", "readers_take_what_you_could_get")
        )
      )
    ),
    section(
      "Transformative insight",
      paragraph(asString(chapterField(chapter, "readersTakeTransformative", "readers_take_transformative")))
    ),
    section(
      "For level 1–2",
      paragraph(asString(chapterField(chapter, "readersForLevel12", "readers_for_level_1_2")))
    ),
  ].filter(Boolean);
  if (parts.length) return parts.join("");
  return formatUserPerspectiveHtml("readers_take", fallback ?? "");
}

function formatNowWhatHtml(chapter: WriterChapter, fallback?: string): string {
  const actions = chapterField(chapter, "nowWhatActions", "now_what_actions");
  if (Array.isArray(actions) && actions.length) {
    const items = actions
      .map((item) => {
        const row = asRecord(item);
        const action = asString(row.action);
        const time = asString(row.estimated_time);
        const link = asString(row.link);
        if (!action) return "";
        return `<li>${action}${time ? ` (${time})` : ""}${link ? ` — <a href="${link}">${link}</a>` : ""}</li>`;
      })
      .filter(Boolean)
      .join("");
    if (items) return `<ul>${items}</ul>`;
  }
  return formatUserPerspectiveHtml("now_what", fallback ?? "");
}

export function buildPerspectiveHtml(
  key: StoryPerspectiveKey,
  chapter: WriterChapter,
  userFields: UserStoryPerspectives
): string {
  switch (key) {
    case "bible":
      return formatBiblePerspectiveHtml(chapter);
    case "boc":
      return formatBocPerspectiveHtml(chapter);
    case "good":
      return formatGoodPerspectiveHtml(chapter);
    case "ai_take":
      return formatAiTakePerspectiveHtml(chapter);
    case "resentment":
      return formatResentmentPerspectiveHtml(chapter);
    case "bad":
      return formatBadPerspectiveHtml(chapter);
    case "readers_take":
      return formatReadersTakeHtml(chapter, userFields.readers_take);
    case "now_what":
      return formatNowWhatHtml(chapter, userFields.now_what);
    case "reframe":
      return formatReframeUserHtml(chapter, userFields.reframe);
    default:
      return "";
  }
}

export function perspectiveDocMeta(
  key: StoryPerspectiveKey,
  chapterId: string,
  folderId: string
): LCDocMeta {
  return {
    kind: "story_perspective",
    perspectiveKey: key,
    chapterId,
    driveFolderId: folderId,
  };
}
