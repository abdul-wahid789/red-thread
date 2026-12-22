export interface BloodGroupDemand {
  group: string;
  open: number;
  urgent: boolean;
  priority: string;
}

export const bloodGroupDemand: BloodGroupDemand[] = [
  { group: "A+", open: 4, urgent: false, priority: "Dhaka Medical (2 units, Standard)" },
  { group: "A-", open: 2, urgent: false, priority: "Evercare Hospital (1 unit, Urgent)" },
  { group: "B+", open: 5, urgent: false, priority: "United Hospital (3 units, Standard)" },
  { group: "B-", open: 7, urgent: true, priority: "Apollo ICU (2 units, Critical)" },
  { group: "O+", open: 6, urgent: false, priority: "Kurmitola General (2 units, Standard)" },
  { group: "O-", open: 11, urgent: true, priority: "Square Hospital ICU (2 units, Critical)" },
  { group: "AB+", open: 2, urgent: false, priority: "Labaid Specialized (1 unit, Standard)" },
  { group: "AB-", open: 3, urgent: false, priority: "CMH Dhaka (1 unit, Urgent)" },
];

export const defaultBloodGroup = "O-";
