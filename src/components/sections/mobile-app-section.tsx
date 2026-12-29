
import {
  Smartphone,
  ArrowRight,
  Monitor,
  Users,
  Landmark,
  Receipt,
  BookOpen,
  ChartPie,
  Layers,
  CheckCircle2,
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
  InteractiveCard,
  MagneticButton,
} from "@/components/animations";

import { MobileShowcase } from
  "@/components/ui/mobile-showcase";

const mobileHighlights = [
  {
    icon: Landmark,
    title: "Loan Management",
    description:
      "Manage and issue Sanga Loans and Bank Loans through the mobile application.",
  },
  {
    icon: Users,
    title: "Group Management",
    description:
      "Access group financial management capabilities through a mobile interface.",
  },
  {
    icon: Receipt,
    title: "Financial Transactions",
    description:
      "Manage group financial transactions and related records.",
  },
  {
    icon: BookOpen,
    title: "Reports & Ledgers",
    description:
      "Access financial reporting and ledger management capabilities.",
  },
];

export function MobileAppSection() {
  return (
    <section
      id="mobile-app"
      aria-labelledby="mobile-app-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-24 border-y border-border
        bg-surface-secondary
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
          -left-48 top-20 -z-10
          h-[500px] w-[500px]
          rounded-full bg-primary/15
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-40 -right-40 -z-10
          h-[400px] w-[400px]
          rounded-full bg-secondary/10
          blur-3xl
        "
      />

      <Container>

        {/* Section Introduction */}

        <Reveal>

          <div className="mx-auto mb-14 max-w-4xl text-center">

            <Badge
              icon={
                <Smartphone
                  size={16}
                  aria-hidden="true"
                />
              }
            >
              New Life Mobile Application
            </Badge>

            <h2
              id="mobile-app-heading"
              className="
                mt-6 font-heading
                text-3xl font-extrabold
                leading-tight tracking-tight
                text-heading sm:text-4xl
                lg:text-5xl
              "
            >
              Your Group Finances.

              <span className="gradient-text mt-2 block">
                Always Within Reach.
              </span>
            </h2>

            <p
              className="
                mx-auto mt-5 max-w-3xl
                text-base leading-8
                text-body-text sm:text-lg
              "
            >
              Discover a mobile financial management
              experience designed to bring group
              administration, loans, transactions
              and financial records together.
            </p>

          </div>

        </Reveal>

        {/* Main Mobile Showcase */}

        <div
          className="
            grid min-w-0 items-center
            gap-14 lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-16
          "
        >

          {/* Left Side — Smartphone Visualization */}

          <Reveal
            direction="right"
            distance={30}
            className="min-w-0"
          >

            <div
              className="
                relative isolate
                overflow-hidden rounded-[36px]
                border border-border
                bg-background px-4 py-10
                sm:px-8 sm:py-12
              "
            >

              {/* Decorative Network Rings */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  left-1/2 top-1/2 -z-10
                  aspect-square w-[85%]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full border
                  border-primary/15
                "
              />

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  left-1/2 top-1/2 -z-10
                  aspect-square w-[65%]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full border
                  border-primary/15
                "
              />

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  inset-16 -z-10
                  rounded-full bg-primary/10
                  blur-3xl
                "
              />

              <MobileShowcase />

            </div>

          </Reveal>

          {/* Right Side — Product Information */}

          <div className="min-w-0">

            <Reveal direction="left">

              <p className="eyebrow-text">
                Financial Management on Mobile
              </p>

              <h3
                className="
                  mt-4 font-heading
                  text-2xl font-bold
                  leading-tight text-heading
                  sm:text-3xl lg:text-4xl
                "
              >
                A Smarter Way to Manage
                Group Financial Activities.
              </h3>

              <p
                className="
                  mt-5 text-base
                  leading-8 text-body-text
                "
              >
                The New Life Mobile Application
                provides a mobile interface for
                essential group financial operations,
                including loan management, financial
                transactions and administrative activities.
              </p>

            </Reveal>

            {/* Mobile Feature Cards */}

            <Stagger
              className="
                mt-8 grid gap-4
                sm:grid-cols-2
              "
              staggerDelay={0.1}
            >

              {mobileHighlights.map((feature) => {
                const Icon = feature.icon;

                return (
                  <StaggerItem key={feature.title}>

                    <InteractiveCard
                      className="rounded-2xl p-5"
                    >

                      <article className="h-full">

                        <div
                          className="
                            flex h-12 w-12
                            items-center justify-center
                            rounded-xl bg-primary-soft
                            text-primary
                            transition-transform
                            duration-300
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

                        <h4
                          className="
                            mt-4 font-heading
                            text-base font-bold
                            text-heading
                          "
                        >
                          {feature.title}
                        </h4>

                        <p
                          className="
                            mt-2 text-sm
                            leading-7 text-body-text
                          "
                        >
                          {feature.description}
                        </p>

                      </article>

                    </InteractiveCard>

                  </StaggerItem>
                );
              })}

            </Stagger>

            {/* Additional Mobile Capabilities */}

            <Reveal delay={0.15}>

              <div
                className="
                  mt-6 rounded-2xl
                  border border-border
                  bg-surface p-5
                "
              >

                <div className="flex items-center gap-3">

                  <ChartPie
                    size={24}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  <h4 className="font-bold text-heading">
                    More Financial Capabilities
                  </h4>

                </div>

                <div
                  className="
                    mt-4 grid gap-3
                    sm:grid-cols-2
                  "
                >

                  {[
                    "Donation Management",
                    "Scholarship Management",
                    "Certificate Management",
                    "Profit Sharing",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2"
                    >

                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-primary"
                        aria-hidden="true"
                      />

                      <span
                        className="
                          text-sm font-medium
                          text-body-text
                        "
                      >
                        {item}
                      </span>

                    </div>
                  ))}

                </div>

              </div>

            </Reveal>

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
                    Explore All Features
                  </Button>

                </MagneticButton>

              </div>

            </Reveal>

          </div>

        </div>

        {/* Connected Platforms Banner */}

        <Reveal delay={0.2}>

          <div
            className="
              relative mt-14 overflow-hidden
              rounded-3xl border border-border
              bg-surface p-6 sm:p-8
              lg:mt-20
            "
          >

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-20 -top-20
                h-64 w-64 rounded-full
                bg-primary/10 blur-3xl
              "
            />

            <div
              className="
                relative flex flex-col gap-6
                lg:flex-row lg:items-center
                lg:justify-between
              "
            >

              <div className="flex items-start gap-4">

                <div
                  className="
                    hidden h-14 w-14 shrink-0
                    items-center justify-center
                    rounded-2xl bg-primary-soft
                    text-primary sm:flex
                  "
                >
                  <Layers
                    size={28}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <div>

                  <h3
                    className="
                      font-heading text-xl
                      font-bold text-heading
                    "
                  >
                    Web and Mobile. One Ecosystem.
                  </h3>

                  <p
                    className="
                      mt-2 max-w-2xl
                      text-sm leading-7
                      text-body-text
                    "
                  >
                    New Life brings the Web Admin
                    Panel and Mobile Application
                    together for centralized group
                    financial management.
                  </p>

                </div>

              </div>

              <Button
                href="/#web-admin"
                variant="secondary"
                className="shrink-0"
                leftIcon={
                  <Monitor
                    size={19}
                    aria-hidden="true"
                  />
                }
                rightIcon={
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                  />
                }
              >
                Explore Web Admin
              </Button>

            </div>

          </div>

        </Reveal>

      </Container>

    </section>
  );
}
