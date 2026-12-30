
import {
  Container,
  SectionHeading,
  Badge,
  Button,
} from "@/components/ui";

import {
  Reveal,
  InteractiveCard,
} from "@/components/animations";

import {
  ArrowRight,
  Layers,
} from "lucide-react";

import { financialWorkflow } from "@/data/how-it-works-page";

export function FinancialWorkflow() {
  return (
    <section className="section-padding border-y border-border bg-surface-secondary">

      <Container>

        <SectionHeading
          eyebrow="FINANCIAL WORKFLOW"
          title="Connected Financial Activities."
          description="Discover the financial management capabilities that work together within the New Life ecosystem."
        />

        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

          {/* Workflow Introduction */}

          <div className="lg:sticky lg:top-28">

            <Reveal direction="right">

              <div className="rounded-[32px] border border-border bg-surface p-6 shadow-card sm:p-8">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">

                  <Layers
                    size={32}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                </div>

                <div className="mt-6">

                  <Badge>UNIFIED FINANCIAL MANAGEMENT</Badge>

                </div>

                <h3 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-heading">
                  Different Activities.
                  <span className="gradient-text mt-2 block">
                    One Ecosystem.
                  </span>
                </h3>

                <p className="mt-5 text-sm leading-7 text-body-text sm:text-base">
                  New Life is designed to bring loan
                  management, transactions, donations,
                  scholarships, reports, ledgers,
                  certificates and profit-sharing
                  activities into a centralized
                  financial management experience.
                </p>

                <p className="mt-4 text-sm leading-7 text-body-text">
                  These capabilities represent connected
                  management functions rather than a
                  required sequence of financial activities.
                </p>

                <div className="mt-7">

                  <Button
                    href="/features"
                    fullWidth
                    rightIcon={
                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore All Features
                  </Button>

                </div>

              </div>

            </Reveal>

          </div>

          {/* Financial Activity Timeline */}

          <div className="relative min-w-0">

            <div
              aria-hidden="true"
              className="absolute bottom-8 left-5 top-8 w-px bg-primary/25 sm:left-6"
            />

            <ol className="relative space-y-5">

              {financialWorkflow.map((activity, index) => {
                const Icon = activity.icon;

                return (
                  <li key={activity.id}>

                    <Reveal
                      direction="up"
                      delay={0.05}
                    >

                      <div className="flex items-start gap-3 sm:gap-5">

                        {/* Timeline Marker */}

                        <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-surface-secondary bg-primary text-xs font-bold text-primary-foreground sm:h-12 sm:w-12 sm:text-sm">

                          {String(index + 1).padStart(2, "0")}

                        </div>

                        {/* Activity Card */}

                        <div className="min-w-0 flex-1">

                          <InteractiveCard className="p-4 sm:p-6">

                            <div className="flex flex-col items-start gap-4 sm:flex-row">

                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">

                                <Icon
                                  size={25}
                                  strokeWidth={1.8}
                                  aria-hidden="true"
                                />

                              </div>

                              <div className="min-w-0 flex-1">

                                <h3 className="font-heading text-lg font-bold text-heading">
                                  {activity.title}
                                </h3>

                                <p className="mt-2 text-sm leading-7 text-body-text">
                                  {activity.description}
                                </p>

                              </div>

                            </div>

                          </InteractiveCard>

                        </div>

                      </div>

                    </Reveal>

                  </li>
                );
              })}

            </ol>

          </div>

        </div>

      </Container>

    </section>
  );
}
