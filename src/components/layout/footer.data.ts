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
      { label: "Donation Requests", href: "/blood-requests" },
      { label: "Search Donors", href: "/search" },
      { label: "Request Blood", href: "/dashboard/create-donation-request" },
      { label: "Funding Ledger", href: "/funding" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Check Eligibility", href: "/#eligibility" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Live Blood Demand", href: "/#demand" },
      { label: "Join as a Donor", href: "/register" },
    ],
  },
];

export const footerContact = {
  email: "abdulwahid.contact@gmail.com",
  whatsappUrl: "https://wa.me/8801849450075",
  telegramUrl: "https://t.me/+8801849450075",
} as const;
