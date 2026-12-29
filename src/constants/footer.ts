
export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterGroup {
  title: string;
  links: FooterLink[];
}

export const footerGroups: FooterGroup[] = [
  {
    title: "Quick Links",
    links: [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "About Us",
        href: "/#overview",
      },
      {
        label: "Features",
        href: "/#features",
      },
      {
        label: "How It Works",
        href: "/#how-it-works",
      },
      {
        label: "Benefits",
        href: "/#benefits",
      },
      {
        label: "Contact",
        href: "/#contact",
      },
    ],
  },

  {
    title: "Our Platforms",
    links: [
      {
        label: "Web Admin Panel",
        href: "/#web-admin",
      },
      {
        label: "Mobile Application",
        href: "/#mobile-app",
      },
    ],
  },

  {
    title: "Financial Capabilities",
    links: [
      {
        label: "Group Management",
        href: "/#features",
      },
      {
        label: "Sanga Loans",
        href: "/#features",
      },
      {
        label: "Bank Loans",
        href: "/#features",
      },
      {
        label: "Financial Transactions",
        href: "/#features",
      },
      {
        label: "Reports & Ledgers",
        href: "/#features",
      },
      {
        label: "Donations",
        href: "/#features",
      },
      {
        label: "Scholarships",
        href: "/#features",
      },
      {
        label: "Certificates",
        href: "/#features",
      },
      {
        label: "Profit Sharing",
        href: "/#features",
      },
    ],
  },
];
