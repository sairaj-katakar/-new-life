
import {
  Users,
  Landmark,
  BookOpen,
  MonitorSmartphone,
  ChartPie,
  HeartHandshake,
  Layers,
  Receipt,
  GraduationCap,
  Award,
  Monitor,
  Smartphone,
} from "lucide-react";

export const benefitCards = [
  {
    id: "loan-management",
    title: "Organized Loan Management",
    description:
      "Manage Sanga Loans and Bank Loans through a connected financial management ecosystem.",
    icon: Landmark,
  },
  {
    id: "financial-records",
    title: "Better Financial Organization",
    description:
      "Maintain organized financial transactions, reports and digital ledgers.",
    icon: BookOpen,
  },
  {
    id: "connected-platforms",
    title: "Connected Web and Mobile",
    description:
      "Access group financial management capabilities through dedicated web and mobile platforms.",
    icon: MonitorSmartphone,
  },
  {
    id: "profit-sharing",
    title: "Organized Profit Sharing",
    description:
      "Support profit-sharing calculations and associated distribution activities.",
    icon: ChartPie,
  },
  {
    id: "community-management",
    title: "Community Financial Activities",
    description:
      "Organize donations, scholarships and certificate-related administrative activities.",
    icon: HeartHandshake,
  },
  {
    id: "unified-management",
    title: "Unified Management Experience",
    description:
      "Bring essential group administration and financial management capabilities into one ecosystem.",
    icon: Layers,
  },
];

export const benefitCategories = [
  {
    id: "administration",
    label: "Group Administration",
    title: "Centralized Group Administration",
    description:
      "Organize multiple groups and their associated administrative activities through a centralized management platform.",
    icon: Users,
    capabilities: [
      {
        title: "Multiple Group Management",
        description:
          "Organize information associated with multiple groups.",
      },
      {
        title: "Centralized Administration",
        description:
          "Bring group administration activities into one management ecosystem.",
      },
      {
        title: "Designed for Scale",
        description:
          "Support a platform designed to accommodate 1,000+ groups.",
      },
    ],
  },
  {
    id: "finance",
    label: "Financial Management",
    title: "Connected Financial Management",
    description:
      "Bring loan management, financial transactions and profit-sharing activities together through organized financial tools.",
    icon: Landmark,
    capabilities: [
      {
        title: "Sanga Loans and Bank Loans",
        description:
          "Support loan issuance and management activities.",
      },
      {
        title: "Financial Transactions",
        description:
          "Maintain organized transaction-related information.",
      },
      {
        title: "Profit Sharing",
        description:
          "Support profit calculations and distribution management.",
      },
    ],
  },
  {
    id: "records",
    label: "Financial Records",
    title: "Organized Financial Documentation",
    description:
      "Maintain financial reports, digital ledgers and certificate-related information within a connected platform.",
    icon: BookOpen,
    capabilities: [
      {
        title: "Financial Reports",
        description:
          "Organize information related to group financial activities.",
      },
      {
        title: "Digital Ledgers",
        description:
          "Maintain ledger-related financial information.",
      },
      {
        title: "Certificate Records",
        description:
          "Manage certificate-related administrative information.",
      },
    ],
  },
  {
    id: "community",
    label: "Community Activities",
    title: "Connected Community Management",
    description:
      "Support donation, scholarship and certificate-related activities within the New Life ecosystem.",
    icon: HeartHandshake,
    capabilities: [
      {
        title: "Donation Management",
        description:
          "Organize donation-related activities and records.",
      },
      {
        title: "Scholarship Management",
        description:
          "Maintain scholarship-related financial information.",
      },
      {
        title: "Certificate Management",
        description:
          "Organize certificate-related activities.",
      },
    ],
  },
];

export const platformAdvantages = [
  {
    id: "web-admin",
    title: "Web Admin Panel",
    eyebrow: "CENTRALIZED WORKSPACE",
    description:
      "A dedicated web administration experience designed for group management and financial activities.",
    icon: Monitor,
    href: "/web-admin",
    features: [
      "Centralized group administration",
      "Loan and transaction management",
      "Financial reports and ledgers",
      "Profit-sharing management",
    ],
  },
  {
    id: "mobile-app",
    title: "Mobile Application",
    eyebrow: "MOBILE WORKSPACE",
    description:
      "A connected mobile experience designed to support essential group financial management activities.",
    icon: Smartphone,
    href: "/mobile-app",
    features: [
      "Mobile group management",
      "Sanga Loan and Bank Loan management",
      "Financial transaction information",
      "Connected financial capabilities",
    ],
  },
];

export const connectedCapabilities = [
  {
    title: "Transactions",
    icon: Receipt,
  },
  {
    title: "Scholarships",
    icon: GraduationCap,
  },
  {
    title: "Certificates",
    icon: Award,
  },
];
