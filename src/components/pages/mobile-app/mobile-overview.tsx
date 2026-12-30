
import {
  Smartphone,
  CheckCircle2,
  Layers,
  Landmark,
  Network,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Badge,
} from "@/components/ui";

import {
  Reveal,
  Counter,
  Stagger,
  StaggerItem,
} from "@/components/animations";

import { MobileShowcase } from "@/components/ui/mobile-showcase";

import { mobileHighlights } from "@/data/mobile-app-page";

const mobileStats = [
  {
    value: 8,
    prefix: "0",
    title: "Management Modules",
    description: "Core financial capabilities",
    icon: Layers,
  },
  {
    value: 2,
    prefix: "0",
    title: "Loan Types",
    description: "Sanga Loans and Bank Loans",
    icon: Landmark,
  },
  {
    value: 1,
    prefix: "0",
    title: "Connected Ecosystem",
    description: "Web and mobile platforms",
    icon: Network,
  },
];

export function MobileOverview() {
  return (
    <section
      id="mobile-overview"
      className="section-padding scroll-mt-28 bg-background"
    >
      <Container>

        <SectionHeading
          eyebrow="MOBILE EXPERIENCE"
          title="Financial Management at Your Fingertips."
          description="Explore the New Life mobile experience through an interactive conceptual application preview."
        />

        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Mobile Application Preview */}

          <Reveal direction="right" className="min-w-0">

            <div className="relative isolate min-w-0 overflow-hidden rounded-[32px] border border-border bg-surface-secondary p-4 sm:p-7">

              <div
                aria-hidden="true"
                className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-30"
              />

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Smartphone size={23} />
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-heading">
                      New Life Mobile
                    </h3>

                    <p className="mt-1 text-xs text-body-text">
                      Interactive demonstration
                    </p>
                  </div>

                </div>

                <Badge variant="outline">
                  Conceptual Preview
                </Badge>

              </div>

              <MobileShowcase />

              <p className="mt-6 text-center text-xs leading-6 text-body-text">
                Illustrative application interface.
                No live financial or customer data is displayed.
              </p>

            </div>

          </Reveal>

          {/* Mobile Application Information */}

          <Reveal direction="left">

            <Badge>MOBILE FINANCIAL WORKSPACE</Badge>

            <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-4xl lg:text-5xl">
              Stay Connected.
              <span className="gradient-text mt-2 block">
                Manage on the Go.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-body-text">
              The New Life Mobile Application is designed
              to bring essential group administration
              and financial management capabilities
              into a connected mobile experience.
            </p>

            <ul className="mt-7 grid gap-3">

              {mobileHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-xl border border-border bg-surface p-3.5 transition-colors hover:border-primary/40"
                >

                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  <span className="text-sm font-medium leading-6 text-heading">
                    {highlight}
                  </span>

                </li>
              ))}

            </ul>

          </Reveal>

        </div>

        {/* Mobile Platform Statistics */}

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-3 sm:mt-16">

          {mobileStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <StaggerItem
                key={stat.title}
                className="h-full"
              >

                <div className="h-full rounded-3xl border border-border bg-surface p-6 text-center shadow-card sm:p-8">

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">

                    <Icon
                      size={28}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />

                  </div>

                  <div className="mt-5 font-heading text-4xl font-extrabold text-primary sm:text-5xl">

                    <Counter
                      value={stat.value}
                      prefix={stat.prefix}
                      duration={1.2}
                    />

                  </div>

                  <h3 className="mt-3 font-bold text-heading">
                    {stat.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-body-text">
                    {stat.description}
                  </p>

                </div>

              </StaggerItem>
            );
          })}

        </Stagger>

      </Container>
    </section>
  );
}
