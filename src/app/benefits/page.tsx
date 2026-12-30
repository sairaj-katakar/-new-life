
import { Sparkles } from "lucide-react";

import {
  PageHero,
  PageCTA,
} from "@/components/shared";

import {
  BenefitsBento,
  BenefitsExplorer,
  PlatformAdvantages,
} from "@/components/pages/benefits";

import { createPageMetadata } from "@/lib/metadata";

// Benefits Page SEO Metadata.

export const metadata = createPageMetadata({
  title: "Benefits",

  description:
    "Discover the benefits of New Life, a centralized group financial management platform designed to support multiple groups, Sanga Loans, Bank Loans, financial records and connected web and mobile experiences.",

  path: "/benefits",

  keywords: [
    "New Life Benefits",
    "Group Financial Management Benefits",
    "Centralized Group Administration",
    "Financial Management Platform",
    "Group Management Software",
    "Web and Mobile Financial Management",
    "Profit Sharing Management",
  ],
});

export default function BenefitsPage() {
  return (
    <>

      {/* Benefits Hero */}

      <PageHero
        breadcrumbs={[
          {
            label: "Benefits",
          },
        ]}
        eyebrow="THE NEW LIFE ADVANTAGE"
        title="Smarter Management."
        highlightedTitle="Stronger Financial Organization."
        description="Discover the advantages of bringing group administration, loan management, financial transactions, reports, ledgers and profit-sharing activities into one connected financial ecosystem."
        icon={
          <Sparkles
            size={42}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        }
        primaryAction={{
          label: "Explore Benefits",
          href: "#benefits-overview",
        }}
        secondaryAction={{
          label: "Discover How It Works",
          href: "/how-it-works",
        }}
      />

      {/* Premium Benefits Grid */}

      <BenefitsBento />

      {/* Interactive Benefits Explorer */}

      <BenefitsExplorer />

      {/* Web and Mobile Advantages */}

      <PlatformAdvantages />

      {/* Final Call to Action */}

      <PageCTA
        title="Discover a More Connected Financial Management Experience."
        description="Explore the New Life ecosystem and discover how its group administration and financial management capabilities work together."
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
