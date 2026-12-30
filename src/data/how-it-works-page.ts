
import {
  Users,
  Wallet,
  BookOpen,
  ChartPie,
  Landmark,
  Receipt,
  HeartHandshake,
  GraduationCap,
  Award,
} from "lucide-react";

export const processSteps = [
  {
    id: "group-management",
    number: "01",
    title: "Manage Multiple Groups",
    shortTitle: "Group Management",
    eyebrow: "CENTRALIZED ADMINISTRATION",
    description:
      "New Life provides a centralized ecosystem designed to support the administration of multiple groups and their associated financial activities.",
    icon: Users,
    capabilities: [
      {
        title: "Centralized Group Administration",
        description:
          "Organize group-related administrative activities within one platform.",
      },
      {
        title: "Group Information Management",
        description:
          "Maintain organized information associated with multiple groups.",
      },
      {
        title: "Designed Group Capacity",
        description:
          "Support a platform designed to accommodate 1,000+ groups.",
      },
    ],
  },
  {
    id: "financial-activities",
    number: "02",
    title: "Manage Financial Activities",
    shortTitle: "Financial Activities",
    eyebrow: "FINANCIAL MANAGEMENT",
    description:
      "Manage Sanga Loans, Bank Loans, financial transactions, donations and scholarship-related activities through connected financial management tools.",
    icon: Wallet,
    capabilities: [
      {
        title: "Loan Management",
        description:
          "Support the issuance and management of Sanga Loans and Bank Loans.",
      },
      {
        title: "Financial Transactions",
        description:
          "Organize financial transactions and associated group records.",
      },
      {
        title: "Donations and Scholarships",
        description:
          "Manage donation and scholarship-related financial information.",
      },
    ],
  },
  {
    id: "financial-records",
    number: "03",
    title: "Maintain Financial Records",
    shortTitle: "Financial Records",
    eyebrow: "ORGANIZED DOCUMENTATION",
    description:
      "Maintain organized financial reports, digital ledgers and certificate-related information within the New Life financial management ecosystem.",
    icon: BookOpen,
    capabilities: [
      {
        title: "Financial Reports",
        description:
          "Maintain organized reports related to group financial activities.",
      },
      {
        title: "Digital Ledgers",
        description:
          "Manage financial ledger information within a centralized platform.",
      },
      {
        title: "Certificate Management",
        description:
          "Organize certificate-related records and administrative activities.",
      },
    ],
  },
  {
    id: "profit-sharing",
    number: "04",
    title: "Manage Profit Sharing",
    shortTitle: "Profit Sharing",
    eyebrow: "PROFIT MANAGEMENT",
    description:
      "Support profit-sharing calculations and distribution activities as part of the connected group financial management ecosystem.",
    icon: ChartPie,
    capabilities: [
      {
        title: "Profit Calculations",
        description:
          "Support calculations associated with group profit sharing.",
      },
      {
        title: "Profit Distribution",
        description:
          "Manage activities associated with profit distribution.",
      },
      {
        title: "Profit-related Records",
        description:
          "Maintain organized information related to profit-sharing activities.",
      },
    ],
  },
];

export const financialWorkflow = [
  {
    id: "loans",
    title: "Loan Management",
    description:
      "Manage Sanga Loan and Bank Loan issuance and associated information.",
    icon: Landmark,
  },
  {
    id: "transactions",
    title: "Financial Transactions",
    description:
      "Organize financial transaction information and group financial records.",
    icon: Receipt,
  },
  {
    id: "donations",
    title: "Donations",
    description:
      "Maintain information associated with donation-related activities.",
    icon: HeartHandshake,
  },
  {
    id: "scholarships",
    title: "Scholarships",
    description:
      "Organize scholarship-related financial and administrative information.",
    icon: GraduationCap,
  },
  {
    id: "reports",
    title: "Reports and Ledgers",
    description:
      "Maintain organized financial reports and digital ledger information.",
    icon: BookOpen,
  },
  {
    id: "certificates",
    title: "Certificates",
    description:
      "Manage certificate-related records and activities.",
    icon: Award,
  },
  {
    id: "profit-sharing",
    title: "Profit Sharing",
    description:
      "Support profit-sharing calculations and distribution management.",
    icon: ChartPie,
  },
];
