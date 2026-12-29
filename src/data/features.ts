
import {
  Receipt,
  BookOpen,
  HeartHandshake,
  GraduationCap,
  Award,
  ChartPie,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface FinancialFeature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "emerald" | "teal" | "gold";
}

export const financialFeatures: FinancialFeature[] = [
  {
    id: "transactions",
    title: "Financial Transactions",
    description:
      "Manage group financial transactions and maintain organized records through a centralized platform.",
    icon: Receipt,
    tone: "emerald",
  },
  {
    id: "reports-ledgers",
    title: "Reports & Ledgers",
    description:
      "Maintain financial reports and digital ledgers for organized group financial administration.",
    icon: BookOpen,
    tone: "teal",
  },
  {
    id: "donations",
    title: "Donations",
    description:
      "Manage donation activities and maintain group donation records in one place.",
    icon: HeartHandshake,
    tone: "gold",
  },
  {
    id: "scholarships",
    title: "Scholarships",
    description:
      "Simplify scholarship-related financial activities and administration.",
    icon: GraduationCap,
    tone: "teal",
  },
  {
    id: "certificates",
    title: "Certificates",
    description:
      "Manage group-related certificates through the centralized digital platform.",
    icon: Award,
    tone: "gold",
  },
  {
    id: "profit-sharing",
    title: "Profit Sharing",
    description:
      "Manage profit-sharing calculations and distribution across groups.",
    icon: ChartPie,
    tone: "emerald",
  },
];

export const loanTypes = [
  {
    id: "sanga-loans",
    title: "Sanga Loans",
    description: "Group loan management and issuance.",
  },
  {
    id: "bank-loans",
    title: "Bank Loans",
    description: "Bank loan management and issuance.",
  },
];
