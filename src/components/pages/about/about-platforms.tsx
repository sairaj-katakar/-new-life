
import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Button,
  Badge,
} from "@/components/ui";

import {
  Stagger,
  StaggerItem,
  InteractiveCard,
} from "@/components/animations";

import { aboutPlatforms } from "@/data/about";

export function AboutPlatforms() {
  return (
    <section className="section-padding bg-background">

      <Container>

        <SectionHeading
          eyebrow="CONNECTED PLATFORMS"
          title="Two Platforms. One Financial Ecosystem."
          description="Explore how the New Life Web Admin Panel and Mobile Application support group financial management."
        />

        <Stagger className="grid gap-7 lg:grid-cols-2">

          {aboutPlatforms.map((platform) => {
            const Icon = platform.icon;

            return (
              <StaggerItem
                key={platform.id}
                className="h-full"
              >

                <InteractiveCard className="p-6 sm:p-9">

                  <div className="flex h-full flex-col">

                    {/* Platform Illustration */}

                    <div className="relative isolate mb-7 flex min-h-48 items-center justify-center overflow-hidden rounded-2xl border border-border bg-primary-soft">

                      <div
                        aria-hidden="true"
                        className="grid-background absolute inset-0 -z-10 opacity-40"
                      />

                      <div
                        aria-hidden="true"
                        className="absolute h-40 w-40 rounded-full border border-primary/15"
                      />

                      <div
                        aria-hidden="true"
                        className="absolute h-56 w-56 rounded-full border border-primary/10"
                      />

                      <div className="relative flex h-28 w-28 items-center justify-center rounded-[28px] border border-primary/20 bg-surface text-primary shadow-card transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none">

                        <Icon
                          size={58}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />

                      </div>

                    </div>

                    <div>
                      <Badge>{platform.label}</Badge>
                    </div>

                    <h3 className="mt-5 font-heading text-2xl font-extrabold text-heading sm:text-3xl">
                      {platform.title}
                    </h3>

                    <p className="mt-4 text-base leading-8 text-body-text">
                      {platform.description}
                    </p>

                    <ul className="mt-6 space-y-4">

                      {platform.features.map((feature) => (

                        <li
                          key={feature}
                          className="flex items-start gap-3"
                        >

                          <CheckCircle2
                            size={20}
                            className="mt-0.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />

                          <span className="text-sm leading-6 text-body-text">
                            {feature}
                          </span>

                        </li>

                      ))}

                    </ul>

                    <div className="mt-auto pt-8">

                      <Button
                        href={platform.href}
                        variant="secondary"
                        fullWidth
                        rightIcon={
                          <ArrowRight
                            size={18}
                            aria-hidden="true"
                          />
                        }
                      >
                        Explore {platform.title}
                      </Button>

                    </div>

                  </div>

                </InteractiveCard>

              </StaggerItem>
            );
          })}

        </Stagger>

      </Container>

    </section>
  );
}
