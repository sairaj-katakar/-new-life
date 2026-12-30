
import { Monitor } from "lucide-react";

import {
  PageHero,
  PageCTA,
} from "@/components/shared";

import {
  AdminOverview,
  AdminModules,
  AdminBenefits,
} from "@/components/pages/web-admin";

import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Web Admin Panel",

  description:
    "Explore the New Life Web Admin Panel designed for centralized group administration, Sanga Loans, Bank Loans, financial transactions, reports, ledgers and profit-sharing management.",

  path: "/web-admin",

  keywords: [
    "New Life Web Admin Panel",
    "Group Administration",
    "Financial Management Dashboard",
    "Centralized Financial Management",
    "Loan Management Platform",
    "Digital Financial Ledgers",
  ],
});

export default function WebAdminPage() {
  return (
    <>

      {/* Web Admin Hero */}

      <PageHero
        breadcrumbs={[
          {
            label: "Web Admin Panel",
          },
        ]}
        eyebrow="WEB ADMIN PANEL"
        title="Centralized Administration."
        highlightedTitle="Simplified Financial Management."
        description="Manage multiple groups, loan activities, financial transactions, reports, ledgers and other essential financial activities through one connected web administration platform."
        icon={
          <Monitor
            size={42}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        }
        primaryAction={{
          label: "Explore Admin Dashboard",
          href: "#admin-overview",
        }}
        secondaryAction={{
          label: "View Management Modules",
          href: "#admin-modules",
        }}
      />

      {/* Interactive Dashboard and Overview */}

      <AdminOverview />

      {/* Administrative Modules */}

      <AdminModules />

      {/* Web Admin Benefits */}

      <AdminBenefits />

      {/* Final CTA */}

      <PageCTA
        title="One Workspace. Comprehensive Financial Management."
        description="Discover the complete New Life financial management ecosystem and its connected web and mobile capabilities."
        primaryAction={{
          label: "Explore All Features",
          href: "/features",
        }}
        secondaryAction={{
          label: "Explore Mobile App",
          href: "/mobile-app",
        }}
      />

    </>
  );
}
