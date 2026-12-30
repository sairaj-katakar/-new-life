
import {
  Network,
  Wallet,
  MonitorSmartphone,
  Users,
  Landmark,
  Receipt,
  BookOpen,
  HeartHandshake,
  GraduationCap,
  Award,
  ChartPie,
  Monitor,
  Smartphone,
} from "lucide-react";

export const platformPurposes = [
  {
    id: "centralized-management",
    title: "Centralized Group Management",
    description:
      "Bring multiple groups and their administrative activities together within a single organized financial management ecosystem.",
    icon: Network,
  },
  {
    id: "financial-organization",
    title: "Simplified Financial Organization",
    description:
      "Support loan management, financial transactions, reports, ledgers and other essential financial activities through connected tools.",
    icon: Wallet,
  },
  {
    id: "connected-experience",
    title: "Connected Digital Experience",
    description:
      "Provide access to group financial management capabilities through the Web Admin Panel and Mobile Application.",
    icon: MonitorSmartphone,
  },
];

export const aboutPlatforms = [
  {
    id: "web-admin",
    label: "WEB PLATFORM",
    title: "Web Admin Panel",
    description:
      "A centralized administration platform designed to support the management of multiple groups and their financial activities.",
    icon: Monitor,
    href: "/web-admin",
    features: [
      "Centralized group administration",
      "Sanga Loan and Bank Loan management",
      "Financial transactions and reporting",
      "Ledgers and profit-sharing management",
    ],
  },
  {
    id: "mobile-app",
    label: "MOBILE PLATFORM",
    title: "Mobile Application",
    description:
      "A mobile experience designed to make group administration and financial management accessible on the go.",
    icon: Smartphone,
    href: "/mobile-app",
    features: [
      "Group management",
      "Sanga Loan and Bank Loan management",
      "Financial records and transactions",
      "Access to financial management capabilities",
    ],
  },
];

export const aboutCapabilities = [
  {
    title: "Group Management",
    description:
      "Manage multiple groups within a centralized ecosystem.",
    icon: Users,
  },
  {
    title: "Loan Management",
    description:
      "Support Sanga Loans and Bank Loans.",
    icon: Landmark,
  },
  {
    title: "Financial Transactions",
    description:
      "Organize and manage financial transaction records.",
    icon: Receipt,
  },
  {
    title: "Reports & Ledgers",
    description:
      "Maintain organized financial reports and digital ledgers.",
    icon: BookOpen,
  },
  {
    title: "Donations",
    description:
      "Support the management of donation-related activities.",
    icon: HeartHandshake,
  },
  {
    title: "Scholarships",
    description:
      "Organize scholarship-related financial information.",
    icon: GraduationCap,
  },
  {
    title: "Certificates",
    description:
      "Manage certificate-related records and activities.",
    icon: Award,
  },
  {
    title: "Profit Sharing",
    description:
      "Support profit-sharing calculations and distribution.",
    icon: ChartPie,
  },
];
