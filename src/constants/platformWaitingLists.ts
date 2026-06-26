import {
  FUTURE_MODULES,
  getFutureModuleByRegistrationStep,
  type FutureModuleConfig,
} from "./futureModules";

export type PlatformWaitingListKey =
  | "careerRating"
  | "financeRating"
  | "familyRating"
  | "relativesProfile";

export interface PlatformWaitingListConfig {
  stepKey: PlatformWaitingListKey;
  title: string;
  description: string;
  emoji: string;
  primaryLabel: string;
  primaryHref: string;
  primaryExternal?: boolean;
  secondaryLabel?: string;
  secondaryHref?: string;
  secondaryExternal?: boolean;
}

function toWaitingListConfig(
  stepKey: PlatformWaitingListKey,
  module: FutureModuleConfig
): PlatformWaitingListConfig {
  const promo = module.registrationPromo;
  const config: PlatformWaitingListConfig = {
    stepKey,
    emoji: module.emoji,
    title: promo?.title ?? `${module.label} — Join the Waiting List`,
    description: promo?.description ?? module.vision,
    primaryLabel: module.waitingList?.label ?? "Join Waiting List",
    primaryHref: module.waitingList?.href ?? "/about",
    primaryExternal: module.waitingList?.external ?? false,
  };

  if (module.exploreLink) {
    config.secondaryLabel = module.exploreLink.label;
    config.secondaryHref = module.exploreLink.href;
    config.secondaryExternal = module.exploreLink.external ?? false;
  }

  return config;
}

const waitingListModules = FUTURE_MODULES.filter(
  (m): m is FutureModuleConfig & { registrationStepKey: PlatformWaitingListKey } =>
    !!m.registrationStepKey &&
    ["careerRating", "financeRating", "familyRating", "relativesProfile"].includes(
      m.registrationStepKey
    )
);

export const PLATFORM_WAITING_LISTS = Object.fromEntries(
  waitingListModules.map((m) => [
    m.registrationStepKey,
    toWaitingListConfig(m.registrationStepKey, m),
  ])
) as Record<PlatformWaitingListKey, PlatformWaitingListConfig>;

export const PLATFORM_WAITING_LIST_STEP_KEYS = Object.keys(
  PLATFORM_WAITING_LISTS
) as PlatformWaitingListKey[];

export const FIRST_PLATFORM_WAITING_LIST_KEY: PlatformWaitingListKey = "careerRating";

export function isFirstPlatformWaitingListStep(key: string): boolean {
  return key === FIRST_PLATFORM_WAITING_LIST_KEY;
}

export function isPlatformWaitingListStep(key: string): key is PlatformWaitingListKey {
  return key in PLATFORM_WAITING_LISTS;
}

export function getPlatformWaitingListConfig(
  key: string
): PlatformWaitingListConfig | undefined {
  if (isPlatformWaitingListStep(key)) {
    return PLATFORM_WAITING_LISTS[key];
  }
  const module = getFutureModuleByRegistrationStep(key);
  if (module?.registrationStepKey && isPlatformWaitingListStep(module.registrationStepKey)) {
    return PLATFORM_WAITING_LISTS[module.registrationStepKey];
  }
  return undefined;
}
