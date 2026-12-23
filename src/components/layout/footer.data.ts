export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const footerTagline = "Connected by kindness. Bound by life.";

export const footerColumns: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { label: "Offer Blood", href: "/register" },
      { label: "Request Blood", href: "/blood-requests" },
      { label: "Volunteer Dispatch", href: "/volunteer" },
    ],
  },
  {
    title: "Safety",
    links: [
      { label: "Eligibility Guide", href: "#eligibility" },
      { label: "Audit & Privacy", href: "/admin" },
      { label: "Hospital Partners", href: "/partners" },
    ],
  },
  {
    title: "Contact",
    links: [{ label: "abdulwahid.contact@gmail.com", href: "mailto:abdulwahid.contact@gmail.com" }],
  },
];
