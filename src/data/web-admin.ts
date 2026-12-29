
import {
  Users,
  Landmark,
  Receipt,
  BookOpen,
  HeartHandshake,
  GraduationCap,
  Award,
  ChartPie,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface AdminModule {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  capabilities: {
    title: string;
    description: string;
  }[];
}

export const adminModules: AdminModule[] = [
  {
    id: "groups",
    title: "Group Management",
    shortTitle: "Groups",
    description:
      "Manage multiple groups through one centralized administrative platform.",
    icon: Users,
    capabilities: [
      {
        title: "Multiple Groups",
        description: "Centralized multi-group administration.",
      },
      {
        title: "Group Administration",
        description: "Manage group-related activities.",
      },
      {
        title: "Group Records",
        description: "Maintain organized group information.",
      },
    ],
  },
  {
    id: "loans",
    title: "Loan Management",
    shortTitle: "Loans",
    description:
      "Manage and issue Sanga Loans and Bank Loans through the Web Admin Panel.",
    icon: Landmark,
    capabilities: [
      {
        title: "Sanga Loans",
        description: "Manage group loan activities.",
      },
      {
        title: "Bank Loans",
        description: "Manage bank loan activities.",
      },
      {
        title: "Loan Issuance",
        description: "Administer loan issuance operations.",
      },
    ],
  },
  {
    id: "transactions",
    title: "Financial Transactions",
    shortTitle: "Transactions",
    description:
      "Manage group financial transactions and maintain organized financial records.",
    icon: Receipt,
    capabilities: [
      {
        title: "Group Transactions",
        description: "Manage group financial activities.",
      },
      {
        title: "Transaction Records",
        description: "Maintain financial transaction records.",
      },
      {
        title: "Financial Administration",
        description: "Centralize financial operations.",
      },
    ],
  },
  {
    id: "reports",
    title: "Reports & Ledgers",
    shortTitle: "Reports",
    description:
      "Maintain financial reports and digital ledgers through a unified platform.",
    icon: BookOpen,
    capabilities: [
      {
        title: "Financial Reports",
        description: "Manage group financial reports.",
      },
      {
        title: "Digital Ledgers",
        description: "Maintain organized ledger records.",
      },
      {
        title: "Financial Records",
        description: "Centralize financial information.",
      },
    ],
  },
  {
    id: "donations",
    title: "Donation Management",
    shortTitle: "Donations",
    description:
      "Manage donation activities and maintain donation-related records.",
    icon: HeartHandshake,
    capabilities: [
      {
        title: "Donation Activities",
        description: "Manage group donation activities.",
      },
      {
        title: "Donation Records",
        description: "Maintain donation information.",
      },
      {
        title: "Centralized Administration",
        description: "Organize donation-related operations.",
      },
    ],
  },
  {
    id: "scholarships",
    title: "Scholarship Management",
    shortTitle: "Scholarships",
    description:
      "Manage scholarship-related financial activities and administration.",
    icon: GraduationCap,
    capabilities: [
      {
        title: "Scholarship Activities",
        description: "Manage scholarship-related operations.",
      },
      {
        title: "Scholarship Records",
        description: "Maintain scholarship information.",
      },
      {
        title: "Financial Administration",
        description: "Organize scholarship finances.",
      },
    ],
  },
  {
    id: "certificates",
    title: "Certificate Management",
    shortTitle: "Certificates",
    description:
      "Manage group-related certificates through the centralized platform.",
    icon: Award,
    capabilities: [
      {
        title: "Group Certificates",
        description: "Manage group-related certificates.",
      },
      {
        title: "Certificate Records",
        description: "Maintain certificate information.",
      },
      {
        title: "Administration",
        description: "Centralize certificate management.",
      },
    ],
  },
  {
    id: "profit-sharing",
    title: "Profit Sharing",
    shortTitle: "Profit Sharing",
    description:
      "Manage profit-sharing calculations and distribution across groups.",
    icon: ChartPie,
    capabilities: [
      {
        title: "Profit Calculation",
        description: "Manage profit-sharing calculations.",
      },
      {
        title: "Profit Distribution",
        description: "Administer profit distribution.",
      },
      {
        title: "Group Records",
        description: "Maintain profit-sharing information.",
      },
    ],
  },
];
