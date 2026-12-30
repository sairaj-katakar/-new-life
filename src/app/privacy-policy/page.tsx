
import type { Metadata } from "next";

import {
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ArrowLeft,
} from "lucide-react";

import {
  Container,
  Button,
} from "@/components/ui";

import { PageHero } from "@/components/shared";

export const metadata: Metadata = {
  title: "Privacy Policy",

  description:
    "Learn about privacy practices associated with the New Life informational website and its enquiry features.",

  robots: {
    index: false,
    follow: true,
  },
};

const privacySections = [
  {
    title: "Introduction",
    paragraphs: [
      "This Privacy Policy describes the proposed privacy practices associated with the New Life informational website.",
      "New Life is a group financial management platform designed to support group administration, financial transactions, loans, reports, ledgers and other financial management activities.",
      "This policy concerns the informational website. Separate privacy terms may apply to the Web Admin Panel and Mobile Application.",
    ],
  },
  {
    title: "Information You Provide",
    paragraphs: [
      "The website enquiry form allows visitors to enter their name, email address, phone number, organization, enquiry category and message.",
      "The enquiry form prepares information locally in the browser and does not automatically submit the information to a website database.",
      "When you choose to open and send an email, the information you include may be received by the enquiry recipient.",
    ],
  },
  {
    title: "Use of Information",
    paragraphs: [
      "Information voluntarily provided through email or other communication channels may be used to respond to enquiries, provide product information and communicate about New Life platform requirements.",
      "Visitors should avoid including confidential financial information, passwords, banking credentials or sensitive account information in general enquiries.",
    ],
  },
  {
    title: "Cookies and Local Storage",
    paragraphs: [
      "The website uses browser storage to remember your selected light or dark appearance preference.",
      "Your browser may allow you to manage or clear locally stored website preferences.",
      "Website hosting services and third-party services may process technical information according to their respective privacy practices.",
    ],
  },
  {
    title: "Third-Party Services",
    paragraphs: [
      "The website provides links to external services, including WhatsApp, Google Maps and email applications.",
      "When you choose to use these services, your interaction may be governed by their respective privacy policies and terms.",
      "The embedded Google Map is loaded when you select the map-loading option. Loading the map establishes a connection with Google Maps.",
    ],
  },
  {
    title: "Information Security",
    paragraphs: [
      "Visitors should exercise appropriate care when sharing personal or financial information through online communication channels.",
      "No method of internet transmission or electronic storage can be guaranteed to be completely secure.",
    ],
  },
  {
    title: "Information Retention",
    paragraphs: [
      "The website enquiry form does not maintain a server-side enquiry database.",
      "Information sent through email or external communication services may be retained according to the applicable communication and service-provider practices.",
    ],
  },
  {
    title: "Your Privacy Choices",
    paragraphs: [
      "You may choose whether to provide optional enquiry information or use external communication services.",
      "You may contact the listed enquiry address to ask questions about information you have voluntarily provided.",
      "Applicable privacy rights may depend on your location and relevant legal requirements.",
    ],
  },
  {
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "This Privacy Policy may be updated to reflect changes to website functionality, communication services and applicable privacy requirements.",
      "Visitors are encouraged to review this page periodically.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>

      {/* Privacy Policy Hero */}

      <PageHero
        breadcrumbs={[
          {
            label: "Privacy Policy",
          },
        ]}
        eyebrow="PRIVACY AND INFORMATION"
        title="Privacy Policy."
        highlightedTitle="Your Information Matters."
        description="Learn about the privacy practices associated with the New Life informational website and its communication features."
        icon={
          <ShieldCheck
            size={42}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        }
      />

      {/* Privacy Policy Content */}

      <section className="section-padding bg-background">

        <Container>

          <article className="mx-auto max-w-4xl rounded-[28px] border border-border bg-surface p-6 shadow-card sm:p-10 lg:p-12">

            <div className="mb-8 border-b border-border pb-6">

              <p className="text-sm font-semibold text-primary">
                Last Updated: December 30, 2026
              </p>

              <p className="mt-4 rounded-xl border border-border bg-surface-secondary p-4 text-sm leading-7 text-body-text">
                Draft website privacy notice.
                This document is subject to review
                before final publication.
              </p>

            </div>

            <div className="space-y-9">

              {privacySections.map((section, index) => (

                <section key={section.title}>

                  <h2 className="font-heading text-xl font-extrabold text-heading sm:text-2xl">

                    {index + 1}. {section.title}

                  </h2>

                  <div className="mt-4 space-y-3">

                    {section.paragraphs.map((paragraph) => (

                      <p
                        key={paragraph}
                        className="text-sm leading-8 text-body-text sm:text-base"
                      >
                        {paragraph}
                      </p>

                    ))}

                  </div>

                </section>

              ))}

              {/* Contact Information */}

              <section>

                <h2 className="font-heading text-xl font-extrabold text-heading sm:text-2xl">
                  10. Contact Us
                </h2>

                <p className="mt-4 text-sm leading-8 text-body-text sm:text-base">
                  For questions regarding this Privacy
                  Policy or the New Life website,
                  please contact us using the following
                  information.
                </p>

                <div className="mt-6 space-y-4 rounded-2xl border border-border bg-surface-secondary p-5 sm:p-6">

                  <a
                    href="mailto:sairajkatkar2005@gmail.com"
                    className="flex items-start gap-3 text-sm font-medium text-primary hover:underline"
                  >

                    <Mail
                      size={20}
                      className="shrink-0"
                      aria-hidden="true"
                    />

                    <span className="min-w-0 wrap-break-word">
                      sairajkatkar2005@gmail.com
                    </span>

                  </a>

                  <a
                    href="tel:+917083232531"
                    className="flex items-center gap-3 text-sm font-medium text-primary hover:underline"
                  >

                    <Phone
                      size={20}
                      className="shrink-0"
                      aria-hidden="true"
                    />

                    +91 70832 32531

                  </a>

                  <div className="flex items-start gap-3 text-sm text-body-text">

                    <MapPin
                      size={20}
                      className="shrink-0 text-primary"
                      aria-hidden="true"
                    />

                    Bengaluru, Karnataka, India

                  </div>

                </div>

              </section>

            </div>

            <div className="mt-10 flex flex-wrap gap-4 border-t border-border pt-7">

              <Button
                href="/"
                variant="secondary"
                leftIcon={
                  <ArrowLeft
                    size={18}
                    aria-hidden="true"
                  />
                }
              >
                Back to Home
              </Button>

              <Button href="/contact">
                Contact Us
              </Button>

            </div>

          </article>

        </Container>

      </section>

    </>
  );
}
