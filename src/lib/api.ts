/** Backward-compatible barrel — import from @/lib/api or from specific modules. */
export { BASE_URL, api, isGatewayRequest } from "@/lib/axiosClient";
export { AUTH_SESSION_CHANGED, notifyAuthSessionChanged } from "@/lib/authEvents";
export {
  getAccessToken,
  getRefreshToken,
  getStoredUser,
  isAuthenticated,
  saveTokens,
  clearTokens,
} from "@/lib/tokenStorage";
export {
  type GuestState,
  type GuestAuthResponse,
  loadGuest,
  clearGuestSession,
  saveGuestSession,
  getGuestTrialsRemaining,
  guestLogoutPreserveSession,
  isGuestSession,
  hasStoredGuestSession,
  parseGuestAuthResponse,
  clearGuestTrials,
} from "@/lib/guestSession";
export { getAuthUserIdSync, getCurrentUserId } from "@/lib/authUserId";
export { ensureGuestSession, signOut, refreshSession } from "@/services/authSession";
export { authApi } from "@/services/authApi";
export {
  profileApi,
  readProfileExtras,
  getProfileApiErrorMessage,
} from "@/services/profileApi";
export { dashboardApi } from "@/services/dashboardApi";
export { checkInApi } from "@/services/checkInApi";
export { practiceApi } from "@/services/practiceApi";
export { goalsApi } from "@/services/goalsApi";
export { journalApi } from "@/services/journalApi";
export { alignmentApi } from "@/services/alignmentApi";
export { careerApi } from "@/services/careerApi";
export { remindersApi } from "@/services/remindersApi";
export { sphereApi } from "@/services/sphereApi";
export { dataPackApi } from "@/services/dataPackApi";
export { communityApi, normalizeCommunityPost } from "@/services/communityApi";
