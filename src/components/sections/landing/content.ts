/**
 * Copy, sample data, and route targets for the public landing page.
 *
 * Nothing here is live data: the demand board, dispatch cards, donor profile
 * and timeline are labelled samples in the UI. Product facts (8 blood groups,
 * 64 districts, 90-day cooldown) are the only figures presented as real.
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

export const HERO_FACTS = [
  { value: "8", label: "blood groups, matched by ABO and Rh" },
  { value: "64", label: "districts, matched upazila by upazila" },
  { value: "90", label: "day whole-blood cooldown, always checked" },
] as const;

export const HERO_SAMPLE = {
  requestId: "REQ-8841",
  bloodGroup: "O-",
  urgency: "Urgent",
  hospital: "Square Hospital · ICU Ward 4",
  needed: "2 units whole blood needed",
  donor: "Farhana R.",
  donorInitials: "FR",
  awaiting: "Awaiting donor pledge",
  matched: "Donor pledged · ETA 18 min",
  action: "Simulate donor pledge",
  reset: "Reset sample",
  note: "Sample request · not a real patient",
} as const;

export type BloodDemandItem = {
  group: BloodGroup;
  open: number;
  urgent: boolean;
  priority: string;
};

export const BLOOD_DEMAND: readonly BloodDemandItem[] = [
  {
    group: "A+",
    open: 4,
    urgent: false,
    priority: "Dhaka Medical · 2 units · Standard",
  },
  {
    group: "A-",
    open: 2,
    urgent: false,
    priority: "Evercare Hospital · 1 unit · Urgent",
  },
  {
    group: "B+",
    open: 5,
    urgent: false,
    priority: "United Hospital · 3 units · Standard",
  },
  {
    group: "B-",
    open: 7,
    urgent: true,
    priority: "Apollo ICU · 2 units · Critical",
  },
  {
    group: "O+",
    open: 6,
    urgent: false,
    priority: "Kurmitola General · 2 units · Standard",
  },
  {
    group: "O-",
    open: 11,
    urgent: true,
    priority: "Square Hospital ICU · 2 units · Critical",
  },
  {
    group: "AB+",
    open: 2,
    urgent: false,
    priority: "Labaid Specialized · 1 unit · Standard",
  },
  {
    group: "AB-",
    open: 3,
    urgent: false,
    priority: "CMH Dhaka · 1 unit · Urgent",
  },
];

export const WORKFLOW_STEPS = [
  {
    id: "request",
    number: "01",
    title: "Request or offer",
    body: "Requesters post the blood group, units, hospital and time. Donors browse pending requests and search by district and upazila.",
  },
  {
    id: "pledge",
    number: "02",
    title: "Pledge with clear eyes",
    body: "RedThread checks ABO/Rh compatibility and the 90-day whole-blood cooldown before a pledge is accepted. One request, one donor.",
  },
  {
    id: "complete",
    number: "03",
    title: "See it through",
    body: "The assigned donor gives blood, then the request is marked done by the donor, a volunteer or an admin. It closes cleanly, with every step on record.",
  },
] as const;

export type WorkflowStepId = (typeof WORKFLOW_STEPS)[number]["id"];

export const CLARITY_POINTS = [
  {
    title: "Structured requests",
    body: "Blood group, units, hospital, date and time in plain view — no shouting into a feed.",
  },
  {
    title: "One visible state",
    body: "Follow every request from pending to in progress to done or canceled, with the next action always named.",
  },
  {
    title: "Eligibility cooldown",
    body: "The 90-day whole-blood check runs before a pledge is accepted, so nobody is asked to give too soon.",
  },
] as const;

export const SAMPLE_TIMELINE = {
  donor: {
    name: "Tariq Mahmud",
    bloodGroup: "O-",
    id: "RT-4092",
    status: "Cooldown clear",
  },
  requestId: "REQ-8841",
  steps: [
    { label: "Request posted", time: "02:10 AM" },
    { label: "Donor pledged", time: "02:16 AM" },
    { label: "Donation marked done", time: "02:34 AM" },
  ],
  note: "Sample timeline · not a real donor or request.",
} as const;

export const VOLUNTEER_DEMO = {
  requestId: "REQ-8841",
  bloodGroup: "O-",
  status: "In progress",
  units: "2 units · ICU Ward 4",
  hospital: "Square Hospital",
  title: "Assigned donor: Farhana Rahman",
  detail: "Registered donor · last donated 118 days ago.",
  done: {
    label: "Mark done",
    prompt: "Mark this donation done?",
    hint: "The request closes as done and the donor's last-donation date is set to today.",
    confirm: "Confirm done",
  },
  cancel: {
    label: "Cancel request",
    prompt: "Cancel this request?",
    hint: "The pledge is released and the request closes as canceled. It cannot be reopened.",
    confirm: "Confirm cancel",
  },
  feedbackDone: "Sample updated · request marked done.",
  feedbackCancel: "Sample updated · request canceled.",
} as const;

export const OVERSIGHT_FEATURES = [
  {
    id: "accounts",
    title: "Accounts and roles",
    body: "Admins block or unblock accounts and promote donors to volunteer or admin. Volunteers cannot manage users.",
  },
  {
    id: "requests",
    title: "Request management",
    body: "Edit or delete pending requests, and move in-progress donations to done or canceled.",
  },
  {
    id: "totals",
    title: "Totals at a glance",
    body: "Admin home shows total donors, total requests and total funding. Volunteer home leaves out funding totals.",
  },
  {
    id: "audit",
    title: "Audit log",
    body: "An admin-only trail of sensitive actions, with phone numbers, passwords and tokens redacted.",
  },
] as const;

export type OversightFeatureId = (typeof OVERSIGHT_FEATURES)[number]["id"];

export const STORIES = [
  {
    initials: "RQ",
    role: "Requester scenario",
    quote:
      "We posted an urgent O- request at 2:10 AM. A compatible donor pledged within six minutes.",
  },
  {
    initials: "RD",
    role: "Regular donor scenario",
    quote:
      "The cooldown check tells me the exact day I'm eligible again, so I know when I can give.",
  },
  {
    initials: "VC",
    role: "Volunteer scenario",
    quote:
      "As a volunteer I can edit or cancel a request when a match stalls, so nothing sits open forever.",
  },
] as const;

export const SAFETY_ITEMS = [
  {
    id: "cooldown",
    title: "Whole-blood cooldown",
    body: "At least 90 days since your last whole-blood donation. RedThread checks the gap before accepting a pledge and shows your next eligible date if you are early.",
  },
  {
    id: "compatibility",
    title: "ABO and Rh compatibility",
    body: "A pledge goes through only when your blood group is compatible with the request under standard whole-blood rules.",
  },
  {
    id: "one-donor",
    title: "One donor per request",
    body: "Once one eligible donor confirms, the request moves from pending to in progress and leaves the public board. Nobody else can pledge.",
  },
  {
    id: "privacy",
    title: "Privacy and contact details",
    body: "The public board lists pending requests only. Contact details are shared between the assigned donor and the requester once a request is in progress or done.",
  },
] as const;

export type RoleItem = {
  id: string;
  label: string;
  title: string;
  body: string;
  action?: { label: string; href: string };
  note?: string;
};

export const ROLES: readonly RoleItem[] = [
  {
    id: "donor",
    label: "Community",
    title: "Donor / Requester",
    body: "Create requests, pledge to donate, track status and see your 90-day cooldown.",
    action: { label: "Create an account", href: "/sign-up" },
  },
  {
    id: "volunteer",
    label: "Coordination",
    title: "Volunteer",
    body: "Create requests and manage every request: edit or remove pending ones, and update status as a donation moves.",
    action: { label: "Sign in", href: "/sign-in" },
  },
  {
    id: "admin",
    label: "Oversight",
    title: "Admin",
    body: "Manage users, roles, statuses, funding records and the audit log.",
    note: "Promoted by an admin.",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Pending requests", href: "/blood-requests" },
      { label: "Find donors", href: "/search" },
      { label: "How it works", href: "/#workflow" },
    ],
  },
  {
    heading: "Account",
    links: [
      { label: "Sign in", href: "/sign-in" },
      { label: "Create an account", href: "/sign-up" },
      { label: "Roles", href: "/#roles" },
    ],
  },
  {
    heading: "More",
    links: [
      { label: "Funding", href: "/funding" },
      { label: "Eligibility & safety", href: "/#eligibility" },
      { label: "Emergency: 999", href: "tel:999" },
    ],
  },
] as const;

export const EMERGENCY_NOTE =
  "RedThread is a matching platform, not an emergency service. In an emergency, call 999 or go to the nearest hospital's emergency department.";
