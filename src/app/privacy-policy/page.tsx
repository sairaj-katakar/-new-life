
import type { Metadata } from "next";

import Link from "next/link";

import {
  ShieldCheck,
  House,
  ChevronRight,
  CalendarDays,
  FileText,
  List,
  Info,
  ArrowUpRight,
  ArrowUp,
  Mail,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";

import {
  Container,
  Button,
} from "@/components/ui";

import {
  Reveal,
} from "@/components/animations";

import {
  privacyPolicyDetails,
  privacyPolicySections,
} from "@/data/privacy-policy";

// Page-specific SEO metadata.

export const metadata: Metadata = {
  title: "Privacy Policy",

  description:
    "Learn about the proposed privacy and information-handling practices of the New Life group financial management platform.",

  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div
      id="privacy-top"
      className="bg-background"
    >

      {/* Privacy Policy Hero Section */}

      <section
        className="
          relative isolate overflow-hidden
          border-b border-border
          bg-background py-7
          sm:py-10
        "
      >

        {/* Decorative Background */}

        <div
          aria-hidden="true"
          className="
            grid-background pointer-events-none
            absolute inset-0 -z-10 opacity-25
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-40 -top-40 -z-10
            h-[450px] w-[450px]
            rounded-full bg-primary/10
            blur-3xl
          "
        />

        <Container>

          {/* Breadcrumb Navigation */}

          <nav
            aria-label="Breadcrumb"
            className="mb-7"
          >
            <ol
              className="
                flex flex-wrap items-center
                gap-2 text-sm
              "
            >

              <li>
                <Link
                  href="/"
                  className="
                    inline-flex items-center
                    gap-2 rounded-md
                    text-body-text
                    transition-colors duration-300
                    hover:text-primary
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-ring
                  "
                >
                  <House
                    size={16}
                    aria-hidden="true"
                  />

                  Home
                </Link>
              </li>

              <li
                aria-hidden="true"
                className="text-body-text"
              >
                <ChevronRight size={15} />
              </li>

              <li
                aria-current="page"
                className="font-semibold text-primary"
              >
                Privacy Policy
              </li>

            </ol>
          </nav>

          {/* Premium Hero Banner */}

          <Reveal>

            <div
              className="
                relative isolate overflow-hidden
                rounded-[32px]
                bg-linear-to-br
                from-[#064E3B]
                via-[#047857]
                to-[#0F766E]
                px-6 py-12
                text-center text-white
                shadow-xl
                sm:px-12 sm:py-16
                lg:py-20
              "
            >

              {/* Decorative Rings */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -right-32 -top-32 -z-10
                  h-96 w-96 rounded-full
                  border border-white/15
                "
              />

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -right-16 -top-16 -z-10
                  h-96 w-96 rounded-full
                  border border-white/10
                "
              />

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -bottom-40 -left-40 -z-10
                  h-96 w-96 rounded-full
                  border border-white/15
                "
              />

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  left-1/2 top-0 -z-10
                  h-64 w-64 -translate-x-1/2
                  rounded-full bg-white/10
                  blur-3xl
                "
              />

              {/* Shield Icon */}

              <div
                className="
                  mx-auto flex h-20 w-20
                  items-center justify-center
                  rounded-3xl border
                  border-white/25
                  bg-white/10
                  shadow-xl backdrop-blur-sm
                "
              >
                <ShieldCheck
                  size={42}
                  strokeWidth={1.6}
                  className="text-emerald-100"
                  aria-hidden="true"
                />
              </div>

              {/* Eyebrow */}

              <div
                className="
                  mt-6 inline-flex items-center
                  gap-2 rounded-full
                  border border-white/20
                  bg-white/10 px-4 py-2
                  text-xs font-semibold
                  tracking-wider text-emerald-50
                "
              >
                <LockKeyhole
                  size={14}
                  aria-hidden="true"
                />

                PRIVACY &amp; DATA PROTECTION
              </div>

              {/* Main Heading */}

              <h1
                className="
                  mt-6 font-heading
                  text-4xl font-extrabold
                  tracking-tight text-white
                  sm:text-5xl lg:text-6xl
                "
              >
                Privacy Policy
              </h1>

              <p
                className="
                  mx-auto mt-5 max-w-2xl
                  text-base leading-8
                  text-emerald-50
                  sm:text-lg
                "
              >
                Understanding privacy, personal
                information and financial data
                handling within the New Life
                digital ecosystem.
              </p>

              {/* Policy Date */}

              <div
                className="
                  mt-7 flex flex-wrap
                  items-center justify-center
                  gap-3
                "
              >

                <div
                  className="
                    inline-flex items-center
                    gap-2 rounded-xl
                    border border-white/15
                    bg-white/10 px-4 py-3
                    text-xs text-emerald-50
                    sm:text-sm
                  "
                >
                  <CalendarDays
                    size={17}
                    aria-hidden="true"
                  />

                  Last Updated:{" "}
                  {privacyPolicyDetails.lastUpdated}
                </div>

                {privacyPolicyDetails.isDraft && (
                  <div
                    className="
                      inline-flex items-center
                      gap-2 rounded-xl
                      border border-[#D4A853]/40
                      bg-[#D4A853]/15
                      px-4 py-3 text-xs
                      font-semibold text-[#F4D58D]
                      sm:text-sm
                    "
                  >
                    <FileText
                      size={17}
                      aria-hidden="true"
                    />

                    Pending Approval
                  </div>
                )}

              </div>

            </div>

          </Reveal>

        </Container>

      </section>

      {/* Main Privacy Policy Content */}

      <section
        className="
          bg-surface-secondary
          py-12 sm:py-16 lg:py-20
        "
      >

        <Container>

          {/* Two Column Layout */}

          <div
            className="
              grid min-w-0 items-start
              gap-8
              lg:grid-cols-[280px_minmax(0,1fr)]
              xl:grid-cols-[320px_minmax(0,1fr)]
              xl:gap-10
            "
          >

            {/* Sticky Table of Contents */}

            <aside
              className="
                min-w-0
                lg:sticky lg:top-28
              "
            >

              <nav
                aria-label="Privacy Policy contents"
                className="
                  overflow-hidden rounded-3xl
                  border border-border
                  bg-surface shadow-card
                "
              >

                {/* Contents Header */}

                <div
                  className="
                    flex items-center gap-3
                    border-b border-border
                    bg-primary-soft p-5
                  "
                >

                  <div
                    className="
                      flex h-10 w-10
                      shrink-0 items-center
                      justify-center rounded-xl
                      bg-primary
                      text-primary-foreground
                    "
                  >
                    <List
                      size={21}
                      aria-hidden="true"
                    />
                  </div>

                  <div>

                    <h2
                      className="
                        font-heading
                        font-bold text-heading
                      "
                    >
                      Table of Contents
                    </h2>

                    <p
                      className="
                        mt-1 text-xs
                        text-body-text
                      "
                    >
                      {privacyPolicySections.length} sections
                    </p>

                  </div>

                </div>

                {/* Contents Links */}

                <ol
                  className="
                    space-y-1 p-3
                    lg:max-h-[calc(100dvh-250px)]
                    lg:overflow-y-auto
                    sm:p-4
                  "
                >

                  {privacyPolicySections.map(
                    (section, index) => (

                      <li key={section.id}>

                        <a
                          href={`#${section.id}`}
                          className="
                            group flex items-start
                            gap-3 rounded-xl
                            px-3 py-3
                            text-sm leading-6
                            text-body-text
                            transition-colors
                            duration-300
                            hover:bg-primary-soft
                            hover:text-primary
                            focus-visible:outline-2
                            focus-visible:outline-ring
                          "
                        >

                          <span
                            className="
                              shrink-0 text-xs
                              font-bold leading-6
                              text-primary
                            "
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="min-w-0 flex-1">
                            {section.title}
                          </span>

                          <ArrowUpRight
                            size={15}
                            className="
                              mt-1 shrink-0
                              text-primary
                              opacity-0
                              transition-opacity
                              group-hover:opacity-100
                              group-focus-visible:opacity-100
                            "
                            aria-hidden="true"
                          />

                        </a>

                      </li>

                    )
                  )}

                </ol>

                {/* Back to Top */}

                <div
                  className="
                    border-t border-border
                    p-4
                  "
                >

                  <a
                    href="#privacy-top"
                    className="
                      flex items-center
                      justify-center gap-2
                      rounded-xl border
                      border-border px-4 py-3
                      text-sm font-semibold
                      text-primary
                      transition-colors
                      hover:border-primary
                      hover:bg-primary-soft
                      focus-visible:outline-2
                      focus-visible:outline-ring
                    "
                  >
                    <ArrowUp
                      size={17}
                      aria-hidden="true"
                    />

                    Back to Top
                  </a>

                </div>

              </nav>

            </aside>

            {/* Privacy Policy Sections */}

            <article
              aria-label="Privacy Policy document"
              className="min-w-0 space-y-6"
            >

              {privacyPolicySections.map(
                (section, index) => (

                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-heading`}
                    className="
                      scroll-mt-28
                      rounded-3xl border
                      border-border
                      bg-surface p-5
                      shadow-card
                      transition-colors
                      duration-300
                      hover:border-primary/30
                      sm:p-8
                      lg:p-10
                    "
                  >

                    {/* Section Heading */}

                    <div
                      className="
                        flex items-start gap-4
                      "
                    >

                      <div
                        className="
                          flex h-12 w-12
                          shrink-0 items-center
                          justify-center
                          rounded-2xl
                          bg-primary-soft
                          font-heading text-lg
                          font-extrabold
                          text-primary
                        "
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="min-w-0">

                        <p
                          className="
                            text-[10px] font-bold
                            uppercase tracking-widest
                            text-primary
                          "
                        >
                          Privacy Policy
                        </p>

                        <h2
                          id={`${section.id}-heading`}
                          className="
                            mt-1 font-heading
                            text-xl font-bold
                            leading-tight
                            text-heading
                            sm:text-2xl
                          "
                        >
                          {section.title}
                        </h2>

                      </div>

                    </div>

                    {/* Decorative Divider */}

                    <div
                      aria-hidden="true"
                      className="
                        mb-6 mt-5 h-px
                        bg-border
                      "
                    />

                    {/* Policy Paragraphs */}

                    <div className="space-y-4">

                      {section.paragraphs.map(
                        (paragraph, paragraphIndex) => (

                          <p
                            key={paragraphIndex}
                            className="
                              text-sm leading-8
                              text-body-text
                              sm:text-base
                            "
                          >
                            {paragraph}
                          </p>

                        )
                      )}

                    </div>

                    {/* Policy Points */}

                    {section.points && (

                      <ul
                        className="
                          mt-5 space-y-3
                        "
                      >

                        {section.points.map(
                          (point, pointIndex) => (

                            <li
                              key={pointIndex}
                              className="
                                flex items-start
                                gap-3 rounded-xl
                                bg-surface-secondary
                                p-3 sm:p-4
                              "
                            >

                              <CheckCircle2
                                size={19}
                                className="
                                  mt-1 shrink-0
                                  text-primary
                                "
                                aria-hidden="true"
                              />

                              <span
                                className="
                                  text-sm leading-7
                                  text-body-text
                                  sm:text-base
                                "
                              >
                                {point}
                              </span>

                            </li>

                          )
                        )}

                      </ul>

                    )}

                  </section>

                )
              )}

              {/* Privacy Contact Card */}

              <div
                className="
                  relative isolate overflow-hidden
                  rounded-3xl border
                  border-primary/20
                  bg-primary-soft
                  p-6 sm:p-8
                "
              >

                <div
                  className="
                    flex h-14 w-14
                    items-center justify-center
                    rounded-2xl bg-primary
                    text-primary-foreground
                  "
                >
                  <Mail
                    size={27}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <h2
                  className="
                    mt-5 font-heading
                    text-xl font-bold
                    text-heading sm:text-2xl
                  "
                >
                  Privacy Questions?
                </h2>

                {privacyPolicyDetails.contactEmail ? (

                  <p
                    className="
                      mt-3 break-all text-sm
                      leading-7 text-body-text
                    "
                  >
                    Contact us at{" "}

                    <a
                      href={`mailto:${privacyPolicyDetails.contactEmail}`}
                      className="
                        font-semibold text-primary
                        underline underline-offset-4
                      "
                    >
                      {privacyPolicyDetails.contactEmail}
                    </a>

                  </p>

                ) : (

                  <p
                    className="
                      mt-3 text-sm leading-7
                      text-body-text
                    "
                  >
                    Official privacy contact
                    information will be provided
                    after confirmation from the
                    New Life administration.
                  </p>

                )}

                <div className="mt-6">

                  <Button
                    href="/"
                    rightIcon={
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                      />
                    }
                  >
                    Return to Homepage
                  </Button>

                </div>

              </div>

            </article>

          </div>

        </Container>

      </section>

    </div>
  );
}
