
import { Network } from "lucide-react";

import {
  PageHero,
  PageCTA,
} from "@/components/shared";

import {
  AboutIntro,
  AboutPurpose,
  AboutPlatforms,
  AboutCapabilities,
} from "@/components/pages/about";

import { createPageMetadata } from "@/lib/metadata";

// About page SEO metadata.

export const metadata = createPageMetadata({
  title: "About Us",

  description:
    "Discover New Life, a centralized group financial management platform designed to support multiple groups, loan management, financial transactions, reports, ledgers and connected web and mobile experiences.",

  path: "/about",

  keywords: [
    "About New Life",
    "Centralized Group Management",
    "Group Financial Ecosystem",
    "Digital Financial Management",
  ],
});

export default function AboutPage() {
  return (
    <>

      {/* About Hero Section */}

      <PageHero
        breadcrumbs={[
          {
            label: "About Us",
          },
        ]}
        eyebrow="ABOUT NEW LIFE"
        title="Bringing Groups Together."
        highlightedTitle="Simplifying Financial Management."
        description="Discover a centralized digital ecosystem designed to simplify group administration, financial activities and connected management through web and mobile platforms."
        icon={
          <Network
            size={40}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        }
        primaryAction={{
          label: "Explore Our Platform",
          href: "#about-platforms",
        }}
        secondaryAction={{
          label: "View Financial Features",
          href: "/features",
        }}
      />

      {/* Introduction and Capacity */}

      <AboutIntro />

      {/* Platform Purpose */}

      <AboutPurpose />

      {/* Connected Platforms */}

      <div
        id="about-platforms"
        className="scroll-mt-28"
      >
        <AboutPlatforms />
      </div>

      {/* Financial Capabilities */}

      <AboutCapabilities />

      {/* Final Call to Action */}

      <PageCTA
        title="Discover the New Life Ecosystem."
        description="Explore a centralized approach to managing groups, financial activities and connected digital experiences."
        primaryAction={{
          label: "Explore Features",
          href: "/features",
        }}
        secondaryAction={{
          label: "How It Works",
          href: "/how-it-works",
        }}
      />

    </>
  );
}
