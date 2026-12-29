
import {
  MonitorSmartphone,
  BookOpen,
  Landmark,
  ChartPie,
  Layers,
  Workflow,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface PlatformBenefit {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "emerald" | "teal" | "gold";
  highlights: string[];
}

export const platformBenefits: PlatformBenefit[] = [
  {
    id: "connected-platforms",
    title: "Web & Mobile Access",
    description:
      "Bring group financial management to both web and mobile platforms through one unified ecosystem.",
    icon: MonitorSmartphone,
    tone: "emerald",
    highlights: [
      "Web Admin Panel",
      "Mobile Application",
    ],
  },
  {
    id: "organized-records",
    title: "Organized Financial Records",
    description:
      "Maintain financial information in an organized manner through centralized reports, transactions and digital ledgers.",
    icon: BookOpen,
    tone: "teal",
    highlights: [
      "Financial Reports",
      "Digital Ledgers",
    ],
  },
  {
    id: "loan-management",
    title: "Unified Loan Management",
    description:
      "Bring Sanga Loan and Bank Loan management together, including loan administration and issuance.",
    icon: Landmark,
    tone: "gold",
    highlights: [
      "Sanga Loans",
      "Bank Loans",
    ],
  },
  {
    id: "profit-sharing",
    title: "Structured Profit Sharing",
    description:
      "Manage profit-sharing calculations and distribution as part of the centralized financial management platform.",
    icon: ChartPie,
    tone: "emerald",
    highlights: [
      "Profit Calculation",
      "Profit Distribution",
    ],
  },
  {
    id: "unified-administration",
    title: "Unified Administration",
    description:
      "Bring essential group administrative activities together through a single digital platform.",
    icon: Layers,
    tone: "teal",
    highlights: [
      "Donations",
      "Scholarships",
      "Certificates",
    ],
  },
  {
    id: "simplified-operations",
    title: "Simplified Financial Operations",
    description:
      "Reduce the need for fragmented management approaches by bringing group financial capabilities into one ecosystem.",
    icon: Workflow,
    tone: "gold",
    highlights: [
      "Group Management",
      "Financial Transactions",
    ],
  },
];
