
import {
  Users,
  HandCoins,
  Landmark,
  Receipt,
  BookOpen,
  HeartHandshake,
  GraduationCap,
  Award,
  ChartPie,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export const featureCategories = [
  "All Features",
  "Administration",
  "Loans",
  "Finance",
  "Community",
] as const;

export type FeatureCategory =
  (typeof featureCategories)[number];

export interface FeatureDetail {
  id: string;
  title: string;
  category: Exclude<FeatureCategory, "All Features">;
  description: string;
  icon: LucideIcon;
  capabilities: string[];
}

export const featureDetails: FeatureDetail[] = [
  {
    id: "group-management",
    title: "Group Management",
    category: "Administration",
    description:
      "Manage multiple groups within a centralized financial management ecosystem designed to support organized administration.",
    icon: Users,
    capabilities: [
      "Centralized group administration",
      "Group-related information management",
      "Management of multiple groups",
      "Designed capacity of 1,000+ groups",
    ],
  },
  {
    id: "sanga-loans",
    title: "Sanga Loans",
    category: "Loans",
    description:
      "Support Sanga Loan issuance and management through the New Life Web Admin Panel and Mobile Application.",
    icon: HandCoins,
    capabilities: [
      "Sanga Loan issuance",
      "Loan information management",
      "Loan-related financial records",
      "Web and mobile accessibility",
    ],
  },
  {
    id: "bank-loans",
    title: "Bank Loans",
    category: "Loans",
    description:
      "Manage Bank Loan activities and related financial information within the centralized New Life ecosystem.",
    icon: Landmark,
    capabilities: [
      "Bank Loan issuance management",
      "Bank Loan information",
      "Loan-related financial records",
      "Web and mobile accessibility",
    ],
  },
  {
    id: "transactions",
    title: "Financial Transactions",
    category: "Finance",
    description:
      "Organize financial transactions and maintain structured financial information across groups.",
    icon: Receipt,
    capabilities: [
      "Financial transaction management",
      "Group financial records",
      "Transaction information organization",
      "Centralized financial administration",
    ],
  },
  {
    id: "reports-ledgers",
    title: "Reports & Ledgers",
    category: "Finance",
    description:
      "Maintain organized financial reports and digital ledgers to support group financial administration.",
    icon: BookOpen,
    capabilities: [
      "Financial reporting",
      "Digital ledger management",
      "Organized financial information",
      "Group-related financial records",
    ],
  },
  {
    id: "donations",
    title: "Donation Management",
    category: "Community",
    description:
      "Support the management of donation-related activities and associated financial information.",
    icon: HeartHandshake,
    capabilities: [
      "Donation information management",
      "Donation-related financial records",
      "Group donation administration",
      "Organized donation information",
    ],
  },
  {
    id: "scholarships",
    title: "Scholarship Management",
    category: "Community",
    description:
      "Organize scholarship-related activities and maintain associated financial and administrative information.",
    icon: GraduationCap,
    capabilities: [
      "Scholarship administration",
      "Scholarship-related information",
      "Financial record management",
      "Organized scholarship records",
    ],
  },
  {
    id: "certificates",
    title: "Certificate Management",
    category: "Administration",
    description:
      "Manage certificate-related activities and records within the New Life platform.",
    icon: Award,
    capabilities: [
      "Certificate administration",
      "Certificate-related records",
      "Organized certificate information",
      "Centralized record management",
    ],
  },
  {
    id: "profit-sharing",
    title: "Profit Sharing",
    category: "Finance",
    description:
      "Support profit-sharing calculations and distribution activities within group financial management.",
    icon: ChartPie,
    capabilities: [
      "Profit-sharing calculations",
      "Profit distribution management",
      "Profit-related financial records",
      "Centralized financial organization",
    ],
  },
];
