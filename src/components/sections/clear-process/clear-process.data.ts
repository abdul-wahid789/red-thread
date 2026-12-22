export interface ClarityPoint {
  title: string;
  description: string;
}

export interface TimelineStep {
  label: string;
  time: string;
}

export const clarityPoints: ClarityPoint[] = [
  {
    title: "Structured Requests:",
    description:
      "Specify blood group, unit count, urgency level, hospital, and clinical notes in under 60 seconds.",
  },
  {
    title: "Live Status Timeline:",
    description:
      "Track every handoff from Pending to Volunteer Accepted to Completed.",
  },
  {
    title: "Eligibility Cooldown:",
    description:
      "Automatic 90-day recovery countdown keeps donors safe between donations.",
  },
];

export const donorProfile = {
  label: "Active Donor Profile · #RT-4092",
  name: "Tariq Mahmud (O-)",
  eligibility: "Eligible in 14 days",
  requestId: "REQUEST #REQ-8841 TIMELINE",
};

export const timelineSteps: TimelineStep[] = [
  { label: "1. Pending Review", time: "02:10 AM" },
  { label: "2. Volunteer Accepted (ETA 18 min)", time: "02:16 AM" },
  { label: "3. Completed at Dhaka Medical", time: "Awaiting" },
];
