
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
    href: "/about",
  },
  {
    label: "Features",
    href: "/features",
  },
  {
    label: "Platforms",
    href: "/web-admin",

    children: [
      {
        label: "Web Admin Panel",
        href: "/web-admin",
        description:
          "Centralized group administration and financial management.",
      },
      {
        label: "Mobile Application",
        href: "/mobile-app",
        description:
          "Manage group financial activities through the mobile application.",
      },
    ],
  },
  {
    label: "How It Works",
    href: "/how-it-works",
  },
  {
    label: "Benefits",
    href: "/benefits",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];
