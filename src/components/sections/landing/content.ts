/**
 * Copy, data, and route targets for the public landing page.
 *
 * Anything that is not yet backed by the API is labelled as a sample in the UI
 * (see `PendingBoard`). Contact destination and phone number are still [TBD]
 * per docs/srs.md — keep the placeholders until they are confirmed.
 */

export const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];

/** Whole-blood compatibility: recipient group → donor groups that can give. */
export const COMPATIBLE_DONORS: Record<BloodGroup, readonly BloodGroup[]> = {
  "A+": ["A+", "A-", "O+", "O-"],
  "A-": ["A-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"],
  "B-": ["B-", "O-"],
  "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  "AB-": ["A-", "B-", "AB-", "O-"],
  "O+": ["O+", "O-"],
  "O-": ["O-"],
};

export const HERO_FACTS = [
  { value: "8", label: "blood groups, matched by ABO and Rh" },
  { value: "64", label: "districts, matched upazila by upazila" },
  { value: "90", label: "day whole-blood cooldown, always checked" },
] as const;

export const PLEDGE_CHECKS = [
  { label: "You are signed in as an active donor", meta: "account" },
  { label: "Your blood group is compatible with the recipient's", meta: "ABO + Rh" },
  { label: "No whole-blood donation in the last 90 days", meta: "cooldown" },
] as const;

export const STEPS = [
  {
    number: "01",
    title: "Find the request",
    body: "Browse pending requests with the blood group, hospital and time in plain view — or search active donors by district and upazila.",
  },
  {
    number: "02",
    title: "Pledge with clear eyes",
    body: "See the compatibility and cooldown check before you commit. One request, one donor, no guessing.",
  },
  {
    number: "03",
    title: "Tie the thread",
    body: "Donate at the hospital on the chosen date, mark it done, and the request closes cleanly.",
  },
] as const;

/** Synthetic sample data — never present these as real patients. */
export const SAMPLE_REQUESTS = [
  {
    bloodGroup: "B-",
    recipient: "Nusrat Jahan",
    hospital: "Enam Medical College Hospital",
    location: "Savar, Dhaka",
    date: "Today",
    time: "10:30 AM",
  },
  {
    bloodGroup: "O+",
    recipient: "Rafiqul Islam",
    hospital: "Rajshahi Medical College Hospital",
    location: "Boalia, Rajshahi",
    date: "Today",
    time: "4:00 PM",
  },
  {
    bloodGroup: "A-",
    recipient: "Farzana Akter",
    hospital: "Chattogram Medical College Hospital",
    location: "Panchlaish, Chattogram",
    date: "Tomorrow",
    time: "9:00 AM",
  },
] as const;

export const DONATION_FAQS = [
  {
    question: "Can I give blood today?",
    answer:
      "Blood banks usually check your age, weight, haemoglobin and general health before accepting a donation. On RedThread, a pledge is only accepted if your blood group is compatible and at least 90 days have passed since your last whole-blood donation. The donation centre's medical team makes the final decision.",
  },
  {
    question: "How should I prepare?",
    answer:
      "Eat a normal meal and drink water before you go. Avoid heavy, fatty food right before donating, bring photo ID, and tell the screening staff about any medicines or recent illness.",
  },
  {
    question: "What happens during the donation?",
    answer:
      "A staff member checks your haemoglobin with a finger-prick test, then places a needle in your arm. The draw usually takes under 15 minutes; you rest for a while afterwards and have something to drink.",
  },
  {
    question: "What should I do afterwards?",
    answer:
      "Keep the plaster on for a few hours, drink extra fluids, and avoid heavy lifting or strenuous exercise for the rest of the day. If you feel dizzy, sit or lie down and tell a staff member. If bleeding or pain continues, contact the donation centre or a healthcare professional.",
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    heading: "Donate",
    links: [
      { label: "Join as a donor", href: "/register" },
      { label: "Find donors", href: "/search" },
      { label: "Pending requests", href: "/blood-requests" },
    ],
  },
  {
    heading: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create an account", href: "/register" },
      { label: "Donation questions", href: "/#questions" },
    ],
  },
  {
    heading: "More",
    links: [
      { label: "Funding", href: "/funding" },
      { label: "Contact", href: "/#contact" },
      { label: "Emergency: 999", href: "tel:999" },
    ],
  },
] as const;

export const EMERGENCY_NOTE =
  "In an emergency, call 999 or go to the nearest hospital's emergency department. RedThread is a matching platform, not an emergency service.";

export const CONTACT_PHONE_PLACEHOLDER = "+880 1XXX-XXXXXX";
