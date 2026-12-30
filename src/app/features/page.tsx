
import { LayoutGrid } from "lucide-react";

import {
  PageHero,
  PageCTA,
} from "@/components/shared";

import {
  LoanManagement,
  FeatureExplorer,
  PlatformAvailability,
} from "@/components/pages/features";

import { createPageMetadata } from "@/lib/metadata";

// Features page SEO metadata.

export const metadata = createPageMetadata({
  title: "Features",

  description:
    "Explore New Life group financial management features including Sanga Loans, Bank Loans, financial transactions, reports, ledgers, donations, scholarships, certificates and profit sharing.",

  path: "/features",

  keywords: [
    "New Life Features",
    "Sanga Loan Management",
    "Bank Loan Management",
    "Financial Transactions",
    "Digital Ledgers",
    "Donation Management",
    "Scholarship Management",
    "Profit Sharing",
  ],
});

export default function FeaturesPage() {
  return (
    <>

      {/* Features Hero */}

      <PageHero
        breadcrumbs={[
          {
            label: "Features",
          },
        ]}
        eyebrow="PLATFORM CAPABILITIES"
        title="Powerful Financial Tools."
        highlightedTitle="One Connected Platform."
        description="Explore comprehensive group administration and financial management capabilities designed to bring loans, transactions, reports, ledgers and community-related activities into one unified ecosystem."
        icon={
          <LayoutGrid
            size={40}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        }
        primaryAction={{
          label: "Explore All Features",
          href: "#feature-explorer",
        }}
        secondaryAction={{
          label: "Learn About New Life",
          href: "/about",
        }}
      />

      {/* Loan Management */}

      <LoanManagement />

      {/* Interactive Feature Explorer */}

      <FeatureExplorer />

      {/* Web and Mobile Platforms */}

      <PlatformAvailability />

      {/* Final CTA */}

      <PageCTA
        title="Simplify Group Financial Management."
        description="Discover how the New Life Web Admin Panel and Mobile Application bring essential financial management capabilities together."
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
