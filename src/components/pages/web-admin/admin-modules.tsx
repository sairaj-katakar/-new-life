
import { CheckCircle2, Layers } from "lucide-react";

import {
  Container,
  SectionHeading,
} from "@/components/ui";

import {
  Stagger,
  StaggerItem,
  InteractiveCard,
} from "@/components/animations";

import { adminModules } from "@/data/web-admin";

export function AdminModules() {
  return (
    <section
      id="admin-modules"
      className="section-padding scroll-mt-28 border-y border-border bg-surface-secondary"
    >
      <Container>
        {/* Section Heading */}

        <SectionHeading
          eyebrow="ADMIN MANAGEMENT MODULES"
          title="Comprehensive Administration Tools."
          description="Explore the core management modules designed to support group administration and financial activities."
        />

        {/* Management Modules Grid */}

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

                    <div className="flex items-center justify-between gap-4">

                      {/* Module Icon */}

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-primary-soft text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:h-16 sm:w-16">

                        <Icon
                          size={30}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </div>

                      {/* Module Number */}

                      <span
                        aria-hidden="true"
                        className="font-heading text-4xl font-extrabold text-primary/20 transition-colors duration-300 group-hover:text-primary/40 sm:text-5xl"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                    {/* Module Title */}

                    <h3 className="mt-6 wrap-break-word font-heading text-xl font-extrabold leading-tight text-heading sm:text-2xl">
                      {module.title}
                    </h3>

                    {/* Module Description */}

                    <p className="mt-4 text-sm leading-7 text-body-text sm:text-base">
                      {module.description}
                    </p>

                    {/* Module Capabilities */}

                    <div className="mt-6 border-t border-border pt-5">

                      {/* Capabilities Heading */}

                      <h4 className="mb-5 flex items-center gap-2 text-sm font-bold text-heading">

                        <Layers
                          size={18}
                          className="shrink-0 text-primary"
                          aria-hidden="true"
                        />

                        Key Capabilities

                      </h4>

                      {/* Capabilities List */}

                      <ul className="space-y-3">

                        {module.capabilities.map((capability) => (
                          <li
                            key={capability.title}
                            className="flex items-start gap-3 rounded-xl border border-border bg-background p-3.5 transition-colors duration-300 hover:border-primary/30 sm:p-4"
                          >

                            {/* Capability Icon */}

                            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">

                              <CheckCircle2
                                size={18}
                                strokeWidth={2}
                                aria-hidden="true"
                              />

                            </div>

                            {/* Capability Content */}

                            <div className="min-w-0 flex-1">

                              <h5 className="wrap-break-word text-sm font-semibold leading-6 text-heading">
                                {capability.title}
                              </h5>

                              <p className="mt-1 wrap-break-word text-xs leading-6 text-body-text sm:text-sm">
                                {capability.description}
                              </p>

                            </div>

                          </li>
                        ))}

                      </ul>

                    </div>

                    {/* Decorative Bottom Indicator */}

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
