
import {
  Users,
  Landmark,
  BookOpen,
  ChartPie,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface WorkflowStep {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  capabilities: string[];
}

export const workflowSteps: WorkflowStep[] = [
  {
    id: "group-management",
    number: "01",
    title: "Manage Multiple Groups",
    shortTitle: "Manage Groups",
    description:
      "Bring multiple groups together through a centralized platform designed to simplify group administration and organize group-related information.",
    icon: Users,
    capabilities: [
      "Centralized group administration",
      "Multiple group management",
      "Organized group records",
      "Designed for 1,000+ groups",
    ],
  },
  {
    id: "financial-management",
    number: "02",
    title: "Manage Financial Activities",
    shortTitle: "Manage Finances",
    description:
      "Manage essential financial operations, including loan management, loan issuance and group financial transactions.",
    icon: Landmark,
    capabilities: [
      "Sanga Loan management",
      "Bank Loan management",
      "Loan management and issuance",
      "Group financial transactions",
    ],
  },
  {
    id: "financial-records",
    number: "03",
    title: "Maintain Financial Records",
    shortTitle: "Maintain Records",
    description:
      "Organize financial and administrative information through centralized reporting, digital ledgers and group-related records.",
    icon: BookOpen,
    capabilities: [
      "Financial reports and digital ledgers",
      "Donation management",
      "Scholarship management",
      "Certificate management",
    ],
  },
  {
    id: "profit-sharing",
    number: "04",
    title: "Manage Profit Sharing",
    shortTitle: "Profit Sharing",
    description:
      "Manage profit-sharing calculations and distribution as part of the centralized group financial management ecosystem.",
    icon: ChartPie,
    capabilities: [
      "Profit-sharing calculations",
      "Profit distribution management",
      "Profit-sharing records",
      "Centralized financial administration",
    ],
  },
];
