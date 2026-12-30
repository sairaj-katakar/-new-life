
import { ArrowUpRight } from "lucide-react";

import {
  Container,
  SectionHeading,
  Button,
} from "@/components/ui";

import {
  Stagger,
  StaggerItem,
  InteractiveCard,
  Reveal,
} from "@/components/animations";

import { aboutCapabilities } from "@/data/about";

export function AboutCapabilities() {
  return (
    <section className="section-padding border-y border-border bg-surface-secondary">

      <Container>

        <SectionHeading
          eyebrow="FINANCIAL CAPABILITIES"
          title="Comprehensive Tools for Group Financial Management."
          description="New Life is designed to bring essential group administration and financial activities into a unified platform."
        />

        <Stagger
          staggerDelay={0.08}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >

          {aboutCapabilities.map((capability) => {
            const Icon = capability.icon;

            return (
              <StaggerItem
                key={capability.title}
                className="h-full"
              >

                <InteractiveCard className="p-6">

                  <div className="flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">

                      <Icon
                        size={25}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-primary/50 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none"
                      aria-hidden="true"
                    />

                  </div>

                  <h3 className="mt-5 font-heading text-lg font-bold text-heading">
                    {capability.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-body-text">
                    {capability.description}
                  </p>

                </InteractiveCard>

              </StaggerItem>
            );
          })}

        </Stagger>

        <Reveal className="mt-10 text-center">

          <Button
            href="/features"
            size="lg"
            rightIcon={
              <ArrowUpRight
                size={19}
                aria-hidden="true"
              />
            }
          >
            Explore All Features
          </Button>

        </Reveal>

      </Container>

    </section>
  );
}
