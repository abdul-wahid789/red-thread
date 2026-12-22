export interface EligibilityItem {
  id: string;
  title: string;
  content: string;
  defaultOpen?: boolean;
  highlightIcon?: boolean;
}

export const eligibilityItems: EligibilityItem[] = [
  {
    id: "age-weight",
    title: "Age & Weight",
    content: "18–60 years old and at least 50 kg (110 lbs).",
    highlightIcon: true,
  },
  {
    id: "recovery-window",
    title: "Recovery Window",
    content: "At least 90 days since your last whole-blood donation.",
  },
  {
    id: "general-health",
    title: "General Health",
    content:
      "Normal temperature, stable hemoglobin, and no recent major surgery or infection.",
    defaultOpen: true,
  },
  {
    id: "privacy-verification",
    title: "Privacy & Verification",
    content:
      "Contact details are shared only with verified volunteers during an active match.",
    defaultOpen: true,
  },
];
