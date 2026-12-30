
import {
  Container,
  SectionHeading,
} from "@/components/ui";

import {
  Stagger,
  StaggerItem,
  InteractiveCard,
} from "@/components/animations";

import { platformPurposes } from "@/data/about";

export function AboutPurpose() {
  return (
    <section className="section-padding border-y border-border bg-surface-secondary">

      <Container>

        <SectionHeading
          eyebrow="OUR PURPOSE"
          title="Designed Around Group Financial Management."
          description="New Life brings essential financial and administrative capabilities together to support a more organized digital experience."
        />

        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {platformPurposes.map((purpose, index) => {
            const Icon = purpose.icon;

            return (
              <StaggerItem
                key={purpose.id}
                className="h-full"
              >

                <InteractiveCard className="p-7 sm:p-8">

                  <div className="flex h-full flex-col">

                    <div className="flex items-center justify-between">

                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">

                        <Icon
                          size={30}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </div>

                      <span className="font-heading text-4xl font-extrabold text-primary/20">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                    <h3 className="mt-7 font-heading text-xl font-bold text-heading sm:text-2xl">
                      {purpose.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-body-text sm:text-base">
                      {purpose.description}
                    </p>

                    <div className="mt-auto pt-7">

                      <div className="h-1 w-12 rounded-full bg-primary transition-all duration-500 group-hover:w-24" />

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
