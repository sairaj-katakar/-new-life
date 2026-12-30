
import {
  CheckCircle2,
  Smartphone,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Badge,
} from "@/components/ui";

import {
  Stagger,
  StaggerItem,
  InteractiveCard,
} from "@/components/animations";

import { adminModules } from "@/data/web-admin";

const mobileDescriptions = [
  "Manage multiple groups and organize group information through the New Life Mobile Application.",

  "Issue and manage Sanga Loans and Bank Loans through the mobile financial management experience.",

  "Manage financial transactions and associated group financial records through mobile.",

  "Access organized financial reports and digital ledgers through the mobile platform.",

  "Manage donation-related activities and associated financial information.",

  "Organize scholarship-related activities and maintain associated records.",

  "Manage certificate-related activities and information through the mobile platform.",

  "Support profit-sharing calculations and distribution activities through the connected financial ecosystem.",
];

export function MobileModules() {
  return (
    <section
      id="mobile-modules"
      className="section-padding scroll-mt-28 border-y border-border bg-surface-secondary"
    >
      <Container>

        <SectionHeading
          eyebrow="MOBILE MANAGEMENT MODULES"
          title="Powerful Capabilities. Mobile Experience."
          description="Discover the essential group administration and financial management modules supported by the New Life Mobile Application."
        />

        <Stagger
          staggerDelay={0.08}
          className="grid gap-6 md:grid-cols-2"
        >

          {adminModules.map((module, index) => {
            const Icon = module.icon;

            return (
              <StaggerItem
                key={module.title}
                className="h-full min-w-0"
              >

                <InteractiveCard className="p-5 sm:p-7 lg:p-8">

                  <article className="flex h-full min-w-0 flex-col">

                    {/* Module Header */}

                    <div className="flex flex-wrap items-center justify-between gap-3">

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:h-16 sm:w-16">

                        <Icon
                          size={30}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </div>

                      <Badge
                        variant="outline"
                        icon={<Smartphone size={14} />}
                      >
                        Mobile App
                      </Badge>

                    </div>

                    {/* Module Information */}

                    <h3 className="mt-6 wrap-break-word font-heading text-xl font-extrabold leading-tight text-heading sm:text-2xl">
                      {module.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-body-text sm:text-base">
                      {mobileDescriptions[index] ??
                        "Explore this financial management capability through the New Life Mobile Application."}
                    </p>

                    {/* Module Capabilities */}

                    <div className="mt-6 border-t border-border pt-5">

                      <h4 className="mb-4 text-sm font-bold text-heading">
                        Key Capabilities
                      </h4>

                      <ul className="space-y-3">

                        {module.capabilities.map((capability) => (

                          <li
                            key={capability.title}
                            className="flex items-start gap-3 rounded-xl border border-border bg-background p-3.5 transition-colors hover:border-primary/30"
                          >

                            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">

                              <CheckCircle2
                                size={18}
                                aria-hidden="true"
                              />

                            </div>

                            <div className="min-w-0 flex-1">

                              <h5 className="wrap-break-word text-sm font-semibold leading-6 text-heading">
                                {capability.title}
                              </h5>

                            </div>

                          </li>

                        ))}

                      </ul>

                    </div>

                    {/* Decorative Indicator */}

                    <div className="mt-auto pt-7">

                      <div
                        aria-hidden="true"
                        className="h-1 w-12 rounded-full bg-primary transition-all duration-500 group-hover:w-24 motion-reduce:transition-none"
                      />

                    </div>

                  </article>

                </InteractiveCard>

              </StaggerItem>
            );
          })}

        </Stagger>

      </Container>
    </section>
  );
}
