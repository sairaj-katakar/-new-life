
import { MessagesSquare } from "lucide-react";

import {
  PageHero,
  PageCTA,
} from "@/components/shared";

import {
  ContactInformation,
  ContactForm,
  ContactLocation,
  ContactFAQ,
} from "@/components/pages/contact";

import { createPageMetadata } from "@/lib/metadata";

// Contact Page SEO Metadata.

export const metadata = createPageMetadata({
  title: "Contact Us",

  description:
    "Contact New Life in Bengaluru, Karnataka, for information about group financial management, Web Admin Panel, Mobile Application, loan management and connected financial capabilities.",

  path: "/contact",

  keywords: [
    "Contact New Life",
    "New Life Bengaluru",
    "New Life Enquiries",
    "Group Financial Management",
    "Financial Management Platform",
    "Web Admin Panel",
    "Mobile Application",
    "Product Demonstration",
  ],
});

export default function ContactPage() {
  return (
    <>

      {/* Contact Page Hero */}

      <PageHero
        breadcrumbs={[
          {
            label: "Contact Us",
          },
        ]}
        eyebrow="CONNECT WITH NEW LIFE"
        title="Let's Start a Conversation."
        highlightedTitle="Build a Connected Future."
        description="Connect with New Life and discover how our group financial management platform can support your administration and financial management requirements."
        icon={
          <MessagesSquare
            size={42}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        }
        primaryAction={{
          label: "Get in Touch",
          href: "#contact-form",
        }}
        secondaryAction={{
          label: "Explore Our Location",
          href: "#contact-location",
        }}
      />

      {/* Contact Categories */}

      <ContactInformation />

      {/* Contact Form and Contact Details */}

      <ContactForm />

      {/* Office Location and Google Maps */}

      <ContactLocation />

      {/* Frequently Asked Questions */}

      <ContactFAQ />

      {/* Final Call to Action */}

      <PageCTA
        title="Discover the New Life Ecosystem."
        description="Explore centralized group administration and financial management through the New Life Web Admin Panel and Mobile Application."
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
