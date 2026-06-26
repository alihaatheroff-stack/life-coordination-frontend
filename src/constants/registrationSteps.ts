export type StepType =

  | "input"

  | "textarea"

  | "card-picker"

  | "slider"

  | "checkbox"

  | "password"

  | "date"

  | "maturity-multi"

  | "one-word"

  | "id-upload"

  | "parent-id-upload"

  | "faith-bundle"

  | "relatives-profile";



export type CardPickerLayout = "list" | "grid";



export type RegistrationAnswers = Record<string, unknown>;



export interface RegistrationStepOption {

  value: string;

  label: string;

  emoji?: string;

  description?: string;

}



export interface RegistrationStep {

  id: number;

  key: string;

  question: string;

  hint?: string;

  type: StepType;

  required?: boolean;

  skippable?: boolean;

  options?: RegistrationStepOption[];

  layout?: CardPickerLayout;

  sliderMin?: number;

  sliderMax?: number;

  placeholder?: string;

  /** Card-picker only: auto-advance after selection (default true). */
  autoAdvance?: boolean;

  showWhen?: (answers: RegistrationAnswers) => boolean;

}



export const ACCOUNT_STEP_KEYS = ["email", "password", "confirmPassword"] as const;



export const CHRISTIAN_FAITH_STEP_KEYS = [

  "doctrine",

  "preferredBibleVersion",

  "maturityLevels",

  "readingStyle",

] as const;



export function isChristianFaith(answers: RegistrationAnswers): boolean {

  return answers.spiritualBackground === "christian";

}



const MINOR_AGE_GROUPS = ["under_12", "teen_13_17"] as const;

const ADULT_AGE_GROUPS = ["young_adult", "adult", "elderly"] as const;



export function isMinorAgeGroup(ageGroup: unknown): boolean {

  return typeof ageGroup === "string" && (MINOR_AGE_GROUPS as readonly string[]).includes(ageGroup);

}



export function isAdultAgeGroup(ageGroup: unknown): boolean {

  return typeof ageGroup === "string" && (ADULT_AGE_GROUPS as readonly string[]).includes(ageGroup);

}



const DOCTRINE_OPTIONS_RAW: RegistrationStepOption[] = [

  { value: "anglican", label: "Anglican", emoji: "🏛️", description: "Anglican communion" },

  { value: "apostolic", label: "Apostolic", emoji: "🕊️", description: "Apostolic tradition" },

  { value: "baptist", label: "Baptist", emoji: "💧", description: "Believer's baptism" },

  { value: "catholic", label: "Catholic", emoji: "⛪", description: "Roman Catholic Church" },

  { value: "church_of_christ", label: "Church of Christ", emoji: "✝️", description: "Restoration movement" },

  { value: "evangelical", label: "Evangelical", emoji: "📢", description: "Gospel-centered faith" },

  { value: "lutheran", label: "Lutheran", emoji: "🎵", description: "Protestant reformation" },

  { value: "methodist", label: "Methodist", emoji: "✝️", description: "Wesleyan tradition" },

  { value: "non_denominational", label: "Non-Denominational", emoji: "🤝", description: "Unity across denominations" },

  { value: "orthodox", label: "Orthodox", emoji: "☦️", description: "Eastern Orthodox" },

  { value: "pentecostal", label: "Pentecostal", emoji: "🔥", description: "Spirit-filled worship" },

  { value: "presbyterian", label: "Presbyterian", emoji: "📖", description: "Reformed governance" },

  { value: "seventh-day_adventist", label: "Seventh-Day Adventist", emoji: "🌅", description: "Sabbath observance" },

  { value: "other", label: "Other", emoji: "➕", description: "Another tradition" },

];



export const DOCTRINE_OPTIONS: RegistrationStepOption[] = [...DOCTRINE_OPTIONS_RAW]
  .sort((a, b) => {
    if (a.value === "other") return 1;
    if (b.value === "other") return -1;
    return a.label.localeCompare(b.label);
  });



const SPIRITUAL_BACKGROUND_OPTIONS_RAW: RegistrationStepOption[] = [

  { value: "agnostic", label: "Agnostic", emoji: "❓", description: "Unsure about faith" },

  { value: "atheist", label: "Atheist", emoji: "🚫", description: "Do not believe in God" },

  { value: "buddhist", label: "Buddhist", emoji: "☸️", description: "Buddhism" },

  { value: "christian", label: "Christian", emoji: "✝️", description: "Follower of Jesus Christ" },

  {

    value: "exploring",

    label: "Exploring",

    emoji: "🔍",

    description: "Not tied to one specific faith yet",

  },

  { value: "hindu", label: "Hindu", emoji: "🕉️", description: "Hinduism" },

  { value: "jewish", label: "Jewish", emoji: "✡️", description: "Judaism" },

  { value: "muslim", label: "Muslim", emoji: "☪️", description: "Islam" },

  { value: "sikh", label: "Sikh", emoji: "🪯", description: "Sikhism" },

  { value: "unbeliever", label: "Unbeliever", emoji: "💭", description: "Not practicing any faith" },

  { value: "other", label: "Other", emoji: "➕", description: "Another spiritual path" },

];



const SPIRITUAL_BACKGROUND_OPTIONS: RegistrationStepOption[] = [...SPIRITUAL_BACKGROUND_OPTIONS_RAW]

  .sort((a, b) => {

    if (a.value === "other") return 1;

    if (b.value === "other") return -1;

    return a.label.localeCompare(b.label);

  });





export const BIBLE_VERSION_OPTIONS: RegistrationStepOption[] = [
  { value: "Amplified Bible", label: "Amplified Bible", emoji: "🔍", description: "Expanded meaning" },
  { value: "ESV", label: "English Standard Version", emoji: "✝️", description: "Word-for-word accuracy" },
  { value: "KJV", label: "King James Version", emoji: "👑", description: "Classic, formal English" },
  { value: "NASB", label: "New American Standard", emoji: "📜", description: "Literal translation" },
  { value: "NIV", label: "New International Version", emoji: "📖", description: "Clear, modern reading" },
  { value: "NKJV", label: "New King James", emoji: "📕", description: "Updated classic language" },
  { value: "NLT", label: "New Living Translation", emoji: "💬", description: "Easy, conversational" },
  { value: "The Message", label: "The Message", emoji: "💡", description: "Paraphrase, fresh voice" },
  { value: "Other", label: "Other", emoji: "➕", description: "Something else" },
].sort((a, b) => {
  if (a.value === "Other") return 1;
  if (b.value === "Other") return -1;
  return a.label.localeCompare(b.label);
});



export const READING_STYLE_OPTIONS: RegistrationStepOption[] = [

  { value: "visual", label: "Visual", emoji: "🎨", description: "Images & video" },

  { value: "text_only", label: "Text-Focused", emoji: "📜", description: "Reading on the page" },

  { value: "audio", label: "Audio", emoji: "🎧", description: "Listening on the go" },

  { value: "mixed", label: "Mixed", emoji: "🔄", description: "A bit of everything" },

];



export const ECONOMIC_CLASS_STEP: Omit<RegistrationStep, "id"> = {

  key: "economicClass",

  question: "Which best describes your economic situation?",

  hint: "Private and optional — this helps us understand your social and economic context.",

  type: "card-picker",

  layout: "list",

  skippable: true,

  options: [

    {

      value: "luxury",

      label: "Luxury",

      emoji: "✨",

      description: "Comfortable with significant financial resources",

    },

    {

      value: "mid_class",

      label: "Mid Class",

      emoji: "🏠",

      description: "Stable middle-income lifestyle",

    },

    {

      value: "economic_challenges",

      label: "Economic Challenges",

      emoji: "💪",

      description: "Facing financial hardship or instability",

    },

    {

      value: "homeless",

      label: "Homeless",

      emoji: "🤝",

      description: "Currently without stable housing",

    },

    {

      value: "incarcerated",

      label: "Incarcerated",

      emoji: "🕊️",

      description: "Currently or recently incarcerated",

    },

  ],

};



const WLB_QUESTIONS: Omit<RegistrationStep, "id">[] = [

  {

    key: "careerRating",

    question: "How fulfilled do you feel in your work?",

    type: "slider",

    sliderMin: 1,

    sliderMax: 10,

    skippable: true,

  },

  {

    key: "financeRating",

    question: "How secure do you feel about your finances?",

    hint: "1 = very stressed, 10 = financially secure",

    type: "slider",

    sliderMin: 1,

    sliderMax: 10,

    skippable: true,

  },

  {

    key: "familyRating",

    question: "How are things with your family?",

    type: "slider",

    sliderMin: 1,

    sliderMax: 10,

    skippable: true,

  },

  {

    key: "relativesProfile",

    question: "Which relatives matter most in your life right now?",

    hint: "Select all that apply — we'll suggest ways to reconnect, including through Periodics.",

    type: "relatives-profile",

    skippable: true,

  },

  {

    key: "acquaintancesRating",

    question: "How connected do you feel socially?",

    type: "slider",

    sliderMin: 1,

    sliderMax: 10,

    skippable: true,

  },

  {

    key: "advocateRating",

    question: "How active are you in advocating for others?",

    type: "slider",

    sliderMin: 1,

    sliderMax: 10,

    skippable: true,

  },

  {

    key: "environmentRating",

    question: "How healthy is your environment — digital and physical?",

    type: "slider",

    sliderMin: 1,

    sliderMax: 10,

    skippable: true,

  },

];



const STEP_DEFINITIONS: Omit<RegistrationStep, "id">[] = [

  {

    key: "displayName",

    question: "How shall LC name you?",

    hint: "Your first name is all we need.",

    type: "input",

    placeholder: "Your name",

    skippable: true,

  },

  {

    key: "parentConsentVerification",

    question: "Parent or guardian consent",

    hint: "Upload your parent or guardian's identification document so we can verify consent for users under 18.",

    type: "parent-id-upload",

    skippable: true,

  },

  {

    key: "identityVerification",

    question: "Verify your identity",

    hint: "Upload 2 forms of ID for secure platform access. Required for communication features and professional services.",

    type: "id-upload",

    skippable: true,

  },

  {

    key: "spiritualBackground",

    question: "What's your spiritual background?",

    hint: "Choose the option that best describes you. If Christian, faith questions open right here.",

    type: "card-picker",

    layout: "list",

    skippable: true,

    autoAdvance: false,

    options: SPIRITUAL_BACKGROUND_OPTIONS,

  },

  ...WLB_QUESTIONS,

  {

    key: "chatConsent",

    question: "Would you like personalized coaching insights?",

    hint: "We can analyze your journal and chat to support your growth — only if you're comfortable.",

    type: "checkbox",

    skippable: true,

  },

  {

    key: "email",

    question: "Where may we send you LC updates?",

    hint: "We'll never spam you.",

    type: "input",

    required: true,

    placeholder: "you@example.com",

  },

  {

    key: "password",

    question: "Pick a password you'll remember",

    hint: "At least 8 characters.",

    type: "password",

    required: true,

    placeholder: "••••••••",

  },

  {

    key: "confirmPassword",

    question: "One more time — same password?",

    type: "password",

    required: true,

    placeholder: "••••••••",

  },

];



export const REGISTRATION_STEPS: RegistrationStep[] = STEP_DEFINITIONS.map(

  (step, index) => ({ ...step, id: index + 1 })

);



export function filterRegistrationSteps(

  steps: RegistrationStep[],

  answers: RegistrationAnswers = {}

): RegistrationStep[] {

  return steps.filter((s) => !s.showWhen || s.showWhen(answers));

}



export function getRegistrationSteps(

  loggedIn: boolean,

  answers: RegistrationAnswers = {}

): RegistrationStep[] {

  const base = loggedIn

    ? REGISTRATION_STEPS.filter(

        (s) => !ACCOUNT_STEP_KEYS.includes(s.key as (typeof ACCOUNT_STEP_KEYS)[number])

      )

    : REGISTRATION_STEPS;



  return filterRegistrationSteps(base, answers).map((step, index) => ({

    ...step,

    id: index + 1,

  }));

}



export function clearChristianFaithAnswers(answers: RegistrationAnswers): RegistrationAnswers {

  const next = { ...answers };

  for (const key of CHRISTIAN_FAITH_STEP_KEYS) {

    delete next[key];

  }

  delete next.bibleFamiliarity;

  next.maturityLevels = [];

  return next;

}



export const DRAFT_STORAGE_KEY = "lc_registration_draft";

/** Bump when steps are added/removed so stale browser drafts reset. */
export const REGISTRATION_FLOW_VERSION = 5;


