
import {
  Monitor,
  ArrowRight,
  Users,
  Landmark,
  BookOpen,
  Layers,
  CheckCircle2,
  Smartphone,
} from "lucide-react";

import {
  Container,
  Badge,
  Button,
} from "@/components/ui";

import {
  Reveal,
  Stagger,
  StaggerItem,
  MagneticButton,
} from "@/components/animations";

import { AdminShowcase } from
  "@/components/ui/admin-showcase";

const adminHighlights = [
  {
    icon: Users,
    title: "Centralized Group Administration",
    description:
      "Manage multiple groups through one administrative platform.",
  },
  {
    icon: Landmark,
    title: "Comprehensive Loan Management",
    description:
      "Manage and issue Sanga Loans and Bank Loans.",
  },
  {
    icon: BookOpen,
    title: "Financial Records & Reporting",
    description:
      "Maintain transactions, financial reports and digital ledgers.",
  },
  {
    icon: Layers,
    title: "Unified Financial Operations",
    description:
      "Manage donations, scholarships, certificates and profit sharing.",
  },
];

export function WebAdminSection() {
  return (
    <section
      id="web-admin"
      aria-labelledby="web-admin-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-24 bg-background
        py-16 sm:py-24 lg:py-28
      "
    >

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="
          grid-background pointer-events-none
          absolute inset-0 -z-10 opacity-20
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-20 -z-10
          h-[500px] w-[500px]
          rounded-full bg-primary/10 blur-3xl
        "
      />

      <Container>

        {/* Section Introduction */}

        <Reveal>
          <div className="mx-auto mb-14 max-w-4xl text-center">

            <Badge
              icon={
                <Monitor
                  size={16}
                  aria-hidden="true"
                />
              }
            >
              New Life Web Admin Panel
            </Badge>

            <h2
              id="web-admin-heading"
              className="
                mt-6 font-heading
                text-3xl font-extrabold
                leading-tight tracking-tight
                text-heading sm:text-4xl
                lg:text-5xl
              "
            >
              Complete Financial Administration.

              <span className="gradient-text mt-2 block">
                One Centralized Dashboard.
              </span>
            </h2>

            <p
              className="
                mx-auto mt-5 max-w-3xl
                text-base leading-8
                text-body-text sm:text-lg
              "
            >
              Explore a unified administrative platform
              designed to simplify group management,
              financial operations, reporting and
              profit-sharing activities.
            </p>

          </div>
        </Reveal>

        {/* Main Product Showcase */}

        <div
          className="
            grid min-w-0 items-center gap-12
            xl:grid-cols-[0.8fr_1.2fr]
            xl:gap-14
          "
        >

          {/* Left Side — Product Information */}

          <div className="min-w-0">

            <Reveal direction="right">

              <p className="eyebrow-text">
                Built for Group Administration
              </p>

              <h3
                className="
                  mt-4 font-heading
                  text-2xl font-bold
                  leading-tight text-heading
                  sm:text-3xl lg:text-4xl
                "
              >
                Manage Your Groups.
                Simplify Your Operations.
              </h3>

              <p
                className="
                  mt-5 text-base leading-8
                  text-body-text
                "
              >
                The New Life Web Admin Panel brings
                essential financial and administrative
                capabilities together, supporting
                centralized management across
                multiple groups.
              </p>

            </Reveal>

            {/* Administration Highlights */}

            <Stagger
              className="mt-8 space-y-4"
              staggerDelay={0.1}
            >

              {adminHighlights.map((highlight) => {
                const Icon = highlight.icon;

                return (
                  <StaggerItem key={highlight.title}>

                    <article
                      className="
                        group flex items-start gap-4
                        rounded-2xl border
                        border-transparent p-3
                        transition-colors duration-300
                        hover:border-border
                        hover:bg-surface
                      "
                    >
                      <div
                        className="
                          flex h-12 w-12 shrink-0
                          items-center justify-center
                          rounded-xl bg-primary-soft
                          text-primary
                          transition-transform duration-300
                          group-hover:scale-110
                          motion-reduce:transform-none
                        "
                      >
                        <Icon
                          size={24}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>

                      <div>

                        <h4
                          className="
                            text-sm font-bold
                            text-heading sm:text-base
                          "
                        >
                          {highlight.title}
                        </h4>

                        <p
                          className="
                            mt-1 text-sm leading-7
                            text-body-text
                          "
                        >
                          {highlight.description}
                        </p>

                      </div>

                    </article>

                  </StaggerItem>
                );
              })}

            </Stagger>

            {/* Call to Action */}

            <Reveal delay={0.2}>

              <div className="mt-8">

                <MagneticButton>

                  <Button
                    href="/#features"
                    size="lg"
                    rightIcon={
                      <ArrowRight
                        size={19}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore All Capabilities
                  </Button>

                </MagneticButton>

              </div>

            </Reveal>

          </div>

          {/* Right Side — Interactive Dashboard */}

          <Reveal
            direction="left"
            distance={30}
            className="min-w-0"
          >

            <div className="relative min-w-0">

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  inset-10 -z-10
                  rounded-full bg-primary/15
                  blur-3xl
                "
              />

              <AdminShowcase />

            </div>

          </Reveal>

        </div>

        {/* Web Admin Capability Strip */}

        <Reveal delay={0.2}>

          <div
            className="
              mt-14 grid gap-5
              rounded-3xl border border-border
              bg-surface-secondary p-6
              sm:grid-cols-2 sm:p-8
              lg:grid-cols-4 lg:mt-20
            "
          >

            {[
              "Multiple Group Management",
              "Loan Management & Issuance",
              "Financial Reports & Ledgers",
              "Profit Sharing Management",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  size={21}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
                />

                <span
                  className="
                    text-sm font-semibold
                    leading-relaxed text-heading
                  "
                >
                  {item}
                </span>
              </div>
            ))}

          </div>

        </Reveal>

        {/* Connected Mobile Platform */}

        <Reveal delay={0.2}>

          <div
            className="
              mt-8 flex flex-col gap-5
              rounded-2xl border border-border
              bg-surface p-5 sm:p-6
              md:flex-row md:items-center
              md:justify-between
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-xl bg-primary-soft
                  text-primary
                "
              >
                <Smartphone
                  size={25}
                  aria-hidden="true"
                />
              </div>

              <div>

                <h4 className="font-bold text-heading">
                  Financial Management on Mobile
                </h4>

                <p
                  className="
                    mt-1 text-sm leading-relaxed
                    text-body-text
                  "
                >
                  Discover the New Life Mobile Application.
                </p>

              </div>

            </div>

            <Button
              href="/#mobile-app"
              variant="secondary"
              rightIcon={
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />
              }
            >
              Explore Mobile App
            </Button>

          </div>

        </Reveal>

      </Container>

    </section>
  );
}
