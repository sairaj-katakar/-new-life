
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
} from "@/components/animations";

import { contactCategories } from "@/data/contact-page";

export function ContactInformation() {
  return (
    <section
      id="contact-information"
      className="section-padding scroll-mt-28 bg-background"
    >
      <Container>
        <SectionHeading
          eyebrow="HOW CAN WE HELP?"
          title="Find the Right Information."
          description="Connect with New Life and discover the financial management capabilities relevant to your requirements."
        />

        <Stagger
          staggerDelay={0.1}
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {contactCategories.map((category) => {
            const Icon = category.icon;

            return (
              <StaggerItem
                key={category.id}
                className="h-full min-w-0"
              >
                <InteractiveCard className="p-6 sm:p-7">
                  <article className="flex h-full flex-col">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/10 bg-primary-soft text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon
                        size={30}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-6 font-heading text-xl font-extrabold text-heading">
                      {category.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-body-text">
                      {category.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <Button
                        href={category.href}
                        variant="ghost"
                        size="sm"
                        rightIcon={
                          <ArrowUpRight
                            size={17}
                            aria-hidden="true"
                          />
                        }
                      >
                        Explore More
                      </Button>
                    </div>

                    <div
                      aria-hidden="true"
                      className="mt-5 h-1 w-10 rounded-full bg-primary transition-all duration-500 group-hover:w-20 motion-reduce:transition-none"
                    />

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
