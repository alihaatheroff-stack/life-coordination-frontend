import { api } from "@/lib/axiosClient";

/** Flatten demographics / wlbPreferences from GET (supports legacy + extra bucket). */
export function readProfileExtras(
  data: Record<string, unknown>,
  bucket: "demographics" | "wlbPreferences"
): Record<string, unknown> {
  const legacyKey = bucket === "wlbPreferences" ? "wlb_preferences" : bucket;
  const root = (data[bucket] ?? data[legacyKey]) as Record<string, unknown> | undefined;
  const extra = root?.extra;
  const fromExtra =
    typeof extra === "object" && extra !== null
      ? (extra as Record<string, unknown>)
      : {};
  const fromRoot = Object.fromEntries(
    Object.entries(root ?? {}).filter(([k]) => k !== "extra")
  );
  return { ...fromRoot, ...fromExtra };
}

export function getProfileApiErrorMessage(error: unknown, fallback = "Request failed"): string {
  const message =
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    (error as { response?: { data?: { message?: string | string[] } } }).response?.data
      ?.message;

  if (Array.isArray(message)) return message.join(", ");
  if (typeof message === "string") return message;
  if (error instanceof Error) return error.message;
  return fallback;
}

export const profileApi = {
  get: () => api.get("/profile"),

  update: (data: {
    displayName?: string;
    name?: string;
    profession?: string;
    missionStatement?: string;
    chatAnalysisConsent?: boolean;
    demographics?: Record<string, unknown>;
    wlbPreferences?: Record<string, unknown>;
    wlb_preferences?: Record<string, unknown>;
  }) => {
    const body: Record<string, unknown> = {};
    const displayName = data.displayName ?? data.name;
    if (displayName) body.displayName = displayName;
    if (data.profession) body.profession = data.profession;
    if (data.missionStatement) body.missionStatement = data.missionStatement;
    if (data.chatAnalysisConsent !== undefined) {
      body.chatAnalysisConsent = data.chatAnalysisConsent;
    }
    if (data.demographics) body.demographics = data.demographics;
    const prefs = data.wlbPreferences ?? data.wlb_preferences;
    if (prefs) body.wlbPreferences = prefs;
    return api.patch("/profile", body);
  },
};
