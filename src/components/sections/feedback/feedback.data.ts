export interface Testimonial {
  quote: string;
  initials: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "“We posted an urgent O- request at 2:10 AM. A volunteer accepted within six minutes with an exact ETA.”",
    initials: "NR",
    name: "Nadia R., Dhaka",
    role: "Requester",
  },
  {
    quote:
      "“The cooldown tracker tells me the exact day I'm eligible again, and I never get spammed.”",
    initials: "TM",
    name: "Tariq M.",
    role: "Regular Donor",
  },
  {
    quote:
      "“Mandatory cancellation reasons mean our team never guesses why a match fell through.”",
    initials: "SK",
    name: "Dr. Samira K.",
    role: "Dispatch Lead",
  },
];
