
export interface NavigationItem {
  label: string;
  href: string;
  description?: string;
  children?: NavigationItem[];
}

export const navigationItems: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/#overview",
  },
  {
    label: "Features",
    href: "/#features",
  },
  {
    label: "Platforms",
    href: "/#overview",
    children: [
      {
        label: "Web Admin Panel",
        href: "/#web-admin",
        description:
          "Centralized group and financial administration.",
      },
      {
        label: "Mobile Application",
        href: "/#mobile-app",
        description:
          "Manage financial activities on the go.",
      },
    ],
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
];
