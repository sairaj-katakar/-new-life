import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy of the New Life platform.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="min-h-screen bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">

        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-body-text">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-primary">Privacy Policy</span>
        </div>

        {/* Page Heading */}
        <h1 className="font-heading text-4xl font-bold text-heading sm:text-5xl">
          Privacy Policy
        </h1>

        <p className="mt-4 text-sm text-body-text">
          Last Updated: December 29, 2026
        </p>

        <p className="mt-4 text-sm font-medium text-primary">
          Draft for demonstration — Pending official approval.
        </p>

        <hr className="my-8 border-border" />

        {/* Privacy Policy Content */}
        <div className="space-y-8 text-base leading-8 text-body-text">

          <section>
            <h2 className="mb-3 text-xl font-bold text-heading">
              1. Introduction
            </h2>
            <p>
              New Life is a centralized group financial management
              platform designed to simplify group administration,
              loan management, financial transactions, reporting
              and other financial activities. This draft Privacy
              Policy outlines the proposed information-handling
              practices of the New Life platform.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-heading">
              2. Information We May Collect
            </h2>
            <p>
              Depending on the services provided, the platform
              may collect the following information:
            </p>

            <ul className="mt-3 list-disc space-y-1 pl-6">
              <li>Name and contact information.</li>
              <li>User account and group information.</li>
              <li>Sanga Loan and Bank Loan information.</li>
              <li>Financial transactions and records.</li>
              <li>Donation and scholarship information.</li>
              <li>Device and browser information.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-heading">
              3. How We May Use Information
            </h2>
            <p>
              Information may be used to support the operation
              and administration of the New Life platform.
            </p>

            <ul className="mt-3 list-disc space-y-1 pl-6">
              <li>Manage groups and financial activities.</li>
              <li>Manage loans and financial transactions.</li>
              <li>Maintain reports and ledgers.</li>
              <li>Manage donations, scholarships and certificates.</li>
              <li>Support profit-sharing activities.</li>
              <li>Improve platform functionality.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-heading">
              4. Data Security
            </h2>
            <p>
              Protecting personal and financial information is
              an important consideration for New Life. Details
              regarding the security measures implemented by
              the platform will be included in the approved
              Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-heading">
              5. Information Sharing
            </h2>
            <p>
              Information may be shared with authorized parties
              or service providers where necessary and legally
              permitted. Specific information-sharing practices
              are subject to official confirmation.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-heading">
              6. Cookies and Local Storage
            </h2>
            <p>
              The New Life website uses local storage to remember
              user preferences, such as light and dark mode.
              Additional cookie and tracking practices, if
              applicable, will be described in the final policy.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-heading">
              7. Data Retention
            </h2>
            <p>
              Information retention periods may depend on
              operational requirements and applicable legal
              obligations. Specific retention and deletion
              procedures will be confirmed in the final policy.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-heading">
              8. User Rights
            </h2>
            <p>
              Subject to applicable laws, users may have the
              right to access, correct or request deletion of
              their personal information. The applicable
              procedures will be provided in the approved policy.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-heading">
              9. Changes to This Privacy Policy
            </h2>
            <p>
              This Privacy Policy may be updated to reflect
              changes in platform functionality, information
              handling practices and applicable legal requirements.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-heading">
              10. Contact Us
            </h2>
            <p>
              For questions or concerns regarding this Privacy
              Policy, please contact the New Life administration.
              Official contact details will be provided after
              confirmation.
            </p>
          </section>

        </div>

        <hr className="my-8 border-border" />

        {/* Return to Homepage */}
        <Link
          href="/"
          className="inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          Back to Home
        </Link>

      </div>
    </section>
  );
}