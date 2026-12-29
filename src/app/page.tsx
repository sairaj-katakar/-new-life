
import {
  HeroSection,
  OverviewSection,
  FeaturesSection,
  WebAdminSection,
  MobileAppSection,
  HowItWorksSection,
  BenefitsSection,
  FAQSection,
  ContactSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>

      {/* Premium Hero Section */}

      <HeroSection />

      {/* Centralized Group Network */}

      <OverviewSection />

      {/* Financial Capabilities Bento Grid */}

      <FeaturesSection />

      {/* Web Admin Panel Showcase */}

      <WebAdminSection />

      {/* Mobile Application Showcase */}

      <MobileAppSection />

      {/* Interactive How It Works Section */}

      <HowItWorksSection />

      {/* Premium Platform Benefits */}

      <BenefitsSection />

      {/* Interactive FAQ Section */}

      <FAQSection />

      {/* Premium Final CTA and Contact Section */}

      <ContactSection />

    </>
  );
}
