export interface SliderEmojiTier {
  emoji: string;
  label: string;
}

const MOOD_SCALE: SliderEmojiTier[] = [
  { emoji: "😔", label: "Really low" },
  { emoji: "😕", label: "Not great" },
  { emoji: "😐", label: "Okay" },
  { emoji: "🙂", label: "Good" },
  { emoji: "🤩", label: "Thriving" },
];

export const SLIDER_EMOJI_MAP: Record<string, SliderEmojiTier[]> = {
  default: MOOD_SCALE,
  bibleFamiliarity: [
    { emoji: "🌱", label: "Brand new" },
    { emoji: "📖", label: "Just starting" },
    { emoji: "📚", label: "Learning" },
    { emoji: "✨", label: "Comfortable" },
    { emoji: "🙌", label: "Very familiar" },
  ],
  spiritRating: [
    { emoji: "🌧️", label: "Dry season" },
    { emoji: "🕯️", label: "Flickering" },
    { emoji: "🕊️", label: "Steady" },
    { emoji: "✨", label: "Connected" },
    { emoji: "🔥", label: "On fire" },
  ],
  soulRating: [
    { emoji: "😢", label: "Heavy heart" },
    { emoji: "😔", label: "Low" },
    { emoji: "😌", label: "Calm" },
    { emoji: "😊", label: "Light" },
    { emoji: "🥰", label: "Full of joy" },
  ],
  bodyRating: [
    { emoji: "😴", label: "Drained" },
    { emoji: "🩹", label: "Run down" },
    { emoji: "🚶", label: "Getting by" },
    { emoji: "💪", label: "Strong" },
    { emoji: "⚡", label: "Energized" },
  ],
  careerRating: [
    { emoji: "😞", label: "Stuck" },
    { emoji: "📉", label: "Unfulfilled" },
    { emoji: "💼", label: "Steady" },
    { emoji: "📈", label: "Growing" },
    { emoji: "🚀", label: "Fulfilled" },
  ],
  financeRating: [
    { emoji: "😰", label: "Stressed" },
    { emoji: "💸", label: "Tight" },
    { emoji: "🪙", label: "Managing" },
    { emoji: "💰", label: "Stable" },
    { emoji: "🏦", label: "Secure" },
  ],
  familyRating: [
    { emoji: "💔", label: "Strained" },
    { emoji: "😔", label: "Difficult" },
    { emoji: "🏠", label: "Okay" },
    { emoji: "🤗", label: "Warm" },
    { emoji: "❤️", label: "Deeply connected" },
  ],
  relativesRating: [
    { emoji: "🚧", label: "Distant" },
    { emoji: "😶", label: "Cool" },
    { emoji: "👋", label: "Cordial" },
    { emoji: "🤝", label: "Close" },
    { emoji: "🫶", label: "Like family" },
  ],
  acquaintancesRating: [
    { emoji: "🥀", label: "Isolated" },
    { emoji: "😶‍🌫️", label: "Disconnected" },
    { emoji: "👥", label: "Some connection" },
    { emoji: "🤝", label: "Connected" },
    { emoji: "🎉", label: "Very social" },
  ],
  advocateRating: [
    { emoji: "😶", label: "Quiet" },
    { emoji: "🤔", label: "Thinking about it" },
    { emoji: "✋", label: "Sometimes" },
    { emoji: "📣", label: "Active" },
    { emoji: "🦸", label: "Champion" },
  ],
  environmentRating: [
    { emoji: "🗑️", label: "Toxic" },
    { emoji: "🌫️", label: "Cluttered" },
    { emoji: "🌿", label: "Improving" },
    { emoji: "🌳", label: "Healthy" },
    { emoji: "🌈", label: "Thriving space" },
  ],
};

export function getSliderTier(value: number, min: number, max: number): number {
  const span = max - min;
  if (span <= 0) return 2;
  const normalized = (value - min) / span;
  if (normalized <= 0.2) return 0;
  if (normalized <= 0.4) return 1;
  if (normalized <= 0.6) return 2;
  if (normalized <= 0.8) return 3;
  return 4;
}

export function getSliderEmojiConfig(stepKey: string): SliderEmojiTier[] {
  return SLIDER_EMOJI_MAP[stepKey] ?? SLIDER_EMOJI_MAP.default;
}

export function getSliderEmojiForValue(
  stepKey: string,
  value: number,
  min: number,
  max: number
): SliderEmojiTier {
  const tiers = getSliderEmojiConfig(stepKey);
  return tiers[getSliderTier(value, min, max)];
}
