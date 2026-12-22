import type { LucideIcon } from "lucide-react";
import { Clock, Droplet, ShieldCheck } from "lucide-react";

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const howItWorksSteps: HowItWorksStep[] = [
  {
    number: "01",
    title: "Request or Offer",
    description:
      "Donors log availability and cooldown status; requesters submit blood group, units, urgency, and hospital details.",
    icon: Droplet,
  },
  {
    number: "02",
    title: "Volunteer Triage",
    description:
      "Trained volunteers filter incoming matches, accept donations with an ETA and notes, or cancel with a mandatory reason.",
    icon: Clock,
  },
  {
    number: "03",
    title: "Verified Handoff",
    description:
      "Hospitals confirm unit delivery while admins maintain full oversight and an immutable audit trail.",
    icon: ShieldCheck,
  },
];
