import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface FieldTooltipData {
  text: string;
  faqLink?: string;
}

interface FieldTooltipRow {
  field_key: string;
  tooltip_text: string;
  faq_link: string | null;
}

// Map field_key to its Q&A page slug
const AUTO_FAQ_MAP: Record<string, string> = {
  email: "why-email-needed",
  age_group: "age-group",
  ageGroup: "age-group",
  marital_status: "marital-status",
  doctrine: "doctrine",
  economic_class: "economic-class",
  economicClass: "economic-class",
  maturity_level: "maturity-level",
  maturityLevels: "maturity-level",
  current_state: "current-state",
  currentState: "current-state",
  family_status: "family-status",
  denomination: "denomination",
  spiritual_background: "spiritual-background",
  spiritualBackground: "spiritual-background",
  full_name: "full-name",
  displayName: "full-name",
  date_of_birth: "date-of-birth",
  password: "password",
  confirmPassword: "password",
  phone: "phone",
  nationality: "nationality",
  bible_version: "bible-version",
  preferredBibleVersion: "bible-version",
  bible_familiarity: "bible-familiarity",
  bibleFamiliarity: "bible-familiarity",
  readingStyle: "bible-version",
  primary_government_id: "identity-verification",
  secondary_id: "identity-verification",
  identityVerification: "identity-verification",
  parentConsentVerification: "identity-verification",
  christianFaithProfile: "what-is-life-coordination",
  userGroup: "what-is-life-coordination",
  relativesProfile: "family-status",
  chatConsent: "what-is-life-coordination",
  whyHere: "what-is-life-coordination",
};

const FALLBACK_TOOLTIPS: Record<string, Record<string, FieldTooltipData>> = {
  registration: {
    whyHere: {
      text: "One word that captures why you're here — we'll use it to personalize your journey.",
      faqLink: "what-is-life-coordination",
    },
    userGroup: {
      text: "This helps LC connect you with the right support — whether you need help or want to help others.",
      faqLink: "what-is-life-coordination",
    },
    parentConsentVerification: {
      text: "Required for users under 18 — upload your parent or guardian's government ID.",
      faqLink: "identity-verification",
    },
    christianFaithProfile: {
      text: "Tell us about your Christian faith — denomination, maturity, and Bible preferences in one place.",
      faqLink: "doctrine",
    },
    displayName: {
      text: "Your legal name for identity verification purposes.",
      faqLink: "full-name",
    },
    currentState: {
      text: "Lets us understand where you are right now so we can help.",
      faqLink: "current-state",
    },
    ageGroup: {
      text: "Used to personalize content for your life stage.",
      faqLink: "age-group",
    },
    spiritualBackground: {
      text: "Helps us understand your faith journey so far.",
      faqLink: "spiritual-background",
    },
    maturityLevels: {
      text: "Helps us tailor spiritual content to your journey.",
      faqLink: "maturity-level",
    },
    doctrine: {
      text: "We respect your beliefs. Content will align with your tradition.",
      faqLink: "doctrine",
    },
    preferredBibleVersion: {
      text: "We'll default to your preferred translation across all platforms.",
      faqLink: "bible-version",
    },
    readingStyle: {
      text: "Helps us present Scripture in the format that works best for you.",
      faqLink: "bible-version",
    },
    bibleFamiliarity: {
      text: "Helps us suggest the right level of Bible study content.",
      faqLink: "bible-familiarity",
    },
    identityVerification: {
      text: "U.S. federal law requires ID verification for communication platforms. We obey the law to protect our church community.",
      faqLink: "identity-verification",
    },
    primary_government_id: {
      text: "Your primary government-issued photo ID is used to verify your identity and protect the community from fraud.",
      faqLink: "identity-verification",
    },
    secondary_id: {
      text: "A second form of ID strengthens verification and helps us comply with federal requirements.",
      faqLink: "identity-verification",
    },
    chatConsent: {
      text: "Optional coaching insights from your journal and chat — only if you're comfortable.",
      faqLink: "what-is-life-coordination",
    },
    email: {
      text: "We'll never share your email. Used for login and important updates.",
      faqLink: "why-email-needed",
    },
    password: {
      text: "Choose a strong password to keep your account secure.",
      faqLink: "password",
    },
    confirmPassword: {
      text: "Confirm your password so we know it's correct.",
      faqLink: "password",
    },
    careerRating: {
      text: "Helps us understand your work-life balance and tailor guidance.",
      faqLink: "current-state",
    },
    economicClass: {
      text: "Keeps guidance relevant to your economic and social situation. Private and optional.",
      faqLink: "economic-class",
    },
    financeRating: {
      text: "Helps us connect you with stewardship and finance resources when you're ready.",
      faqLink: "economic-class",
    },
    familyRating: {
      text: "Helps us connect you with relevant family and relationship resources.",
      faqLink: "family-status",
    },
    relativesRating: {
      text: "Rate how things are with the relatives you selected.",
      faqLink: "family-status",
    },
    relativesProfile: {
      text: "Pick the relatives that matter — we can suggest Periodics to help you reconnect.",
      faqLink: "family-status",
    },
    acquaintancesRating: {
      text: "Helps us gauge your social connections and community needs.",
      faqLink: "current-state",
    },
    advocateRating: {
      text: "Helps us understand how you serve and advocate for others.",
      faqLink: "how-to-contribute",
    },
    environmentRating: {
      text: "Helps us support your digital and physical wellbeing.",
      faqLink: "current-state",
    },
  },
};

export function useFieldTooltips(pageKey: string) {
  const [tooltips, setTooltips] = useState<Record<string, FieldTooltipData>>(
    FALLBACK_TOOLTIPS[pageKey] || {}
  );

  useEffect(() => {
    supabase
      .from("field_tooltips")
      .select("field_key, tooltip_text, faq_link")
      .eq("page_key", pageKey)
      .eq("is_active", true)
      .then(({ data }) => {
        if (data && data.length > 0) {
          const map: Record<string, FieldTooltipData> = {};
          (data as FieldTooltipRow[]).forEach((t) => {
            map[t.field_key] = {
              text: t.tooltip_text,
              faqLink: t.faq_link || AUTO_FAQ_MAP[t.field_key] || undefined,
            };
          });
          setTooltips((prev) => ({ ...prev, ...map }));
        }
      });
  }, [pageKey]);

  return tooltips;
}

export function getRegistrationTooltip(
  tooltips: Record<string, FieldTooltipData>,
  stepKey: string
): FieldTooltipData | undefined {
  return tooltips[stepKey];
}
