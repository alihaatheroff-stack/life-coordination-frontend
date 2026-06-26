import axios from "axios";
import { api, profileApi, readProfileExtras } from "@/lib/api";

/** Gateway Swagger: POST /v1/api/v1/chapter/submit (BASE_URL /v1 + /api/v1/chapter/...). */
const CHAPTER_PREFIX = "/api/v1/chapter";

const LIFE_STATES = ["THRIVING", "PERSEVERING", "NEUTRAL", "CHALLENGED"] as const;
type LifeState = (typeof LIFE_STATES)[number];

export type StoryUserPerspectivesInput = {
  readers_take?: string;
  now_what?: string;
  reframe?: string;
};

export type SubmitChapterApiBody = {
  story_raw: string;
  doctrine?: string;
  life_state?: LifeState;
  wlb_category?: string;
  age_perspective?: string;
  chapter_title?: string;
  chapter_number?: number;
  is_anonymous?: boolean;
  reframe_what_i_thought?: string;
  reframe_what_i_think_now?: string;
  reframe_the_shift?: string;
  readers_take_what_you_could_get?: string;
  readers_take_transformative?: string;
  readers_for_level_1_2?: string;
  now_what_actions?: Array<{ action: string; link?: string | null; estimated_time?: string }>;
  writer_consents_to_connection?: boolean;
};

export type WriterChapter = Record<string, unknown>;

function normalizeLifeState(raw: string | undefined): LifeState | undefined {
  if (!raw?.trim()) return undefined;
  const upper = raw.trim().toUpperCase();
  return LIFE_STATES.includes(upper as LifeState) ? (upper as LifeState) : undefined;
}

export function buildSubmitChapterPayload(input: {
  story_raw: string;
  chapter_title?: string;
  doctrine?: string;
  life_state?: string;
  wlb_category?: string;
  userPerspectives?: StoryUserPerspectivesInput;
}): SubmitChapterApiBody {
  const body: SubmitChapterApiBody = {
    story_raw: input.story_raw,
  };

  if (input.chapter_title?.trim()) {
    body.chapter_title = input.chapter_title.trim();
  }
  if (input.doctrine?.trim()) {
    body.doctrine = input.doctrine.trim();
  }

  const lifeState = normalizeLifeState(input.life_state);
  if (lifeState) {
    body.life_state = lifeState;
  }

  if (input.wlb_category?.trim()) {
    body.wlb_category = input.wlb_category.trim();
  }

  const user = input.userPerspectives;
  if (user?.readers_take?.trim()) {
    body.readers_take_what_you_could_get = user.readers_take.trim();
  }
  if (user?.reframe?.trim()) {
    body.reframe_what_i_think_now = user.reframe.trim();
  }
  if (user?.now_what?.trim()) {
    body.now_what_actions = [{ action: user.now_what.trim() }];
  }

  return body;
}

export function chapterHasAiContent(chapter: WriterChapter): boolean {
  const textFields = [
    "biblePerspective",
    "bocPerspective",
    "goodWarning",
    "aiTake",
    "resentmentAiAnalysis",
    "badWorldPhilosophy",
    "badBiblicalTruthLight",
  ];
  if (textFields.some((key) => typeof chapter[key] === "string" && String(chapter[key]).trim())) {
    return true;
  }
  const listFields = ["bibleVerses", "goodHelpfulElements", "badHarmfulElements"];
  return listFields.some((key) => Array.isArray(chapter[key]) && (chapter[key] as unknown[]).length > 0);
}

export function getChapterSubmitErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const message = error.response?.data?.message;

    if (Array.isArray(message) && message.length > 0) {
      return message.map((item) => String(item)).join(" ");
    }

    if (status === 400) {
      return typeof message === "string" && message.trim()
        ? message
        : "Invalid story submission. Check your profile settings and try again.";
    }
    if (status === 404) {
      return "Story submit endpoint not found. The API may need to be updated.";
    }
    if (status === 401) {
      return "Session expired. Please sign in again.";
    }
    if (status === 403) {
      return "You don't have permission to submit stories.";
    }
    if (status && status >= 500) {
      return "Server error while generating perspectives. Try again in a moment.";
    }
    if (typeof message === "string" && message.trim()) {
      return message;
    }
    if (error.code === "ERR_NETWORK") {
      return "Could not reach the server. Check your connection.";
    }
  }

  if (error instanceof Error && error.message === "NOT_AUTHENTICATED") {
    return "Please sign in to submit your story.";
  }

  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return "Could not generate perspectives. Please try again.";
}

export async function getStorySubmitContext(): Promise<{
  doctrine: string;
  life_state?: LifeState;
  wlb_category: string;
}> {
  try {
    const { data } = await profileApi.get();
    const demo = readProfileExtras(data, "demographics") as Record<string, string>;
    const wlb = readProfileExtras(data, "wlbPreferences") as Record<string, string>;
    const extra = (wlb.extra as Record<string, string> | undefined) ?? {};

    const rawLifeState = extra.current_state ?? wlb.current_state ?? "";
    const lifeState = normalizeLifeState(rawLifeState);

    return {
      doctrine: demo.doctrine ?? demo.faith_tradition ?? "",
      ...(lifeState ? { life_state: lifeState } : {}),
      wlb_category: extra.wlb_category ?? wlb.wlb_category ?? "",
    };
  } catch {
    return { doctrine: "", wlb_category: "" };
  }
}

export async function submitStoryChapter(input: {
  story_raw: string;
  chapter_title?: string;
  doctrine?: string;
  life_state?: string;
  wlb_category?: string;
  userPerspectives?: StoryUserPerspectivesInput;
}): Promise<WriterChapter> {
  const body = buildSubmitChapterPayload(input);
  const { data } = await api.post<WriterChapter>(`${CHAPTER_PREFIX}/submit`, body);
  return data ?? {};
}

export async function listWriterChapters(): Promise<WriterChapter[]> {
  const { data } = await api.get<WriterChapter[] | { items?: WriterChapter[] }>(CHAPTER_PREFIX);
  if (Array.isArray(data)) return data;
  return data?.items ?? [];
}

export async function getWriterChapter(id: string): Promise<WriterChapter | null> {
  const { data } = await api.get<WriterChapter>(`${CHAPTER_PREFIX}/${id}`);
  return data ?? null;
}
