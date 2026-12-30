
import { Workflow } from "lucide-react";

import {
  PageHero,
  PageCTA,
} from "@/components/shared";

import {
  ProcessExplorer,
  FinancialWorkflow,
  ConnectedEcosystem,
} from "@/components/pages/how-it-works";

import { createPageMetadata } from "@/lib/metadata";

// How It Works SEO Metadata.

export const metadata = createPageMetadata({
  title: "How It Works",

  description:
    "Discover how New Life brings group administration, Sanga Loans, Bank Loans, financial transactions, reports, ledgers and profit-sharing management together through connected web and mobile platforms.",

  path: "/how-it-works",

  keywords: [
    "How New Life Works",
    "Group Financial Workflow",
    "Group Administration Process",
    "Financial Management Workflow",
    "Connected Financial Ecosystem",
    "Loan Management Process",
    "Profit Sharing Management",
  ],
});

export default function HowItWorksPage() {
  return (
    <>

      {/* How It Works Hero */}

      <PageHero
        breadcrumbs={[
          {
            label: "How It Works",
          },
        ]}
        eyebrow="HOW NEW LIFE WORKS"
        title="From Group Management"
        highlightedTitle="to Financial Organization."
        description="Discover how New Life brings group administration, loan management, financial activities, reporting and profit sharing together within one connected digital ecosystem."
        icon={
          <Workflow
            size={42}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        }
        primaryAction={{
          label: "Explore the Process",
          href: "#process-explorer",
        }}
        secondaryAction={{
          label: "View All Features",
          href: "/features",
        }}
      />

      {/* Interactive Process Explorer */}

      <ProcessExplorer />

      {/* Financial Activities */}

      <FinancialWorkflow />

      {/* Connected Web and Mobile Ecosystem */}

      <ConnectedEcosystem />

      {/* Final Call to Action */}

      <PageCTA
        title="One Connected Approach to Group Financial Management."
        description="Explore how the New Life Web Admin Panel and Mobile Application bring essential financial management capabilities into one centralized ecosystem."
        primaryAction={{
          label: "Explore Web Admin",
          href: "/web-admin",
        }}
        secondaryAction={{
          label: "Explore Mobile App",
          href: "/mobile-app",
        }}
      />

    </>
  );
}
