
import { Smartphone } from "lucide-react";

import {
  PageHero,
  PageCTA,
} from "@/components/shared";

import {
  MobileOverview,
  MobileModules,
  MobileBenefits,
} from "@/components/pages/mobile-app";

import { createPageMetadata } from "@/lib/metadata";

// Mobile Application SEO Metadata.

export const metadata = createPageMetadata({
  title: "Mobile Application",

  description:
    "Explore the New Life Mobile Application designed for group management, Sanga Loans, Bank Loans, financial transactions, reports, ledgers, donations, scholarships, certificates and profit sharing.",

  path: "/mobile-app",

  keywords: [
    "New Life Mobile Application",
    "Mobile Financial Management",
    "Group Management App",
    "Sanga Loan Management",
    "Bank Loan Management",
    "Mobile Financial Records",
    "Group Financial Management",
  ],
});

export default function MobileAppPage() {
  return (
    <>

      {/* Mobile Application Hero */}

      <PageHero
        breadcrumbs={[
          {
            label: "Mobile Application",
          },
        ]}
        eyebrow="NEW LIFE MOBILE APPLICATION"
        title="Your Group Finances."
        highlightedTitle="Always Within Reach."
        description="Discover a connected mobile financial management experience designed to support group administration, loans, financial transactions, reports, ledgers and other essential financial activities."
        icon={
          <Smartphone
            size={42}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        }
        primaryAction={{
          label: "Explore Mobile Experience",
          href: "#mobile-overview",
        }}
        secondaryAction={{
          label: "View Mobile Capabilities",
          href: "#mobile-modules",
        }}
      />

      {/* Mobile Application Overview */}

      <MobileOverview />

      {/* Mobile Management Modules */}

      <MobileModules />

      {/* Mobile Application Benefits */}

      <MobileBenefits />

      {/* Final Call to Action */}

      <PageCTA
        title="Connected Financial Management. Wherever You Go."
        description="Discover how the New Life Web Admin Panel and Mobile Application bring essential group financial management capabilities into one connected ecosystem."
        primaryAction={{
          label: "Explore All Features",
          href: "/features",
        }}
        secondaryAction={{
          label: "Explore Web Admin",
          href: "/web-admin",
        }}
      />

    </>
  );
}
