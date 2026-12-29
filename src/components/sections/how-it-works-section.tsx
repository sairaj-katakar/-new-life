
import {
  Workflow,
  Monitor,
  Smartphone,
  ArrowRight,
  Layers,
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
} from "@/components/animations";

import { WorkflowTimeline } from
  "@/components/ui/workflow-timeline";

const platformOptions = [
  {
    icon: Monitor,
    title: "Web Admin Panel",
    description:
      "Explore centralized group administration and financial management through the Web Admin Panel.",
    href: "/#web-admin",
    buttonText: "Explore Web Admin",
  },
  {
    icon: Smartphone,
    title: "Mobile Application",
    description:
      "Discover group financial management capabilities through the New Life Mobile Application.",
    href: "/#mobile-app",
    buttonText: "Explore Mobile App",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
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
          -left-48 top-20 -z-10
          h-[500px] w-[500px]
          rounded-full bg-primary/10 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-40 -right-40 -z-10
          h-[450px] w-[450px]
          rounded-full bg-secondary/10 blur-3xl
        "
      />

      <Container>

        {/* Section Introduction */}

        <Reveal>

          <div className="mx-auto mb-14 max-w-4xl text-center">

            <Badge
              icon={
                <Workflow
                  size={16}
                  aria-hidden="true"
                />
              }
            >
              How New Life Works
            </Badge>

            <h2
              id="how-it-works-heading"
              className="
                mt-6 font-heading
                text-3xl font-extrabold
                leading-tight tracking-tight
                text-heading sm:text-4xl
                lg:text-5xl
              "
            >
              From Group Management.

              <span className="gradient-text mt-2 block">
                To Organized Financial Operations.
              </span>
            </h2>

            <p
              className="
                mx-auto mt-5 max-w-3xl
                text-base leading-8
                text-body-text sm:text-lg
              "
            >
              Discover how New Life brings group
              administration, financial activities,
              reporting and profit sharing together
              through one centralized ecosystem.
            </p>

          </div>

        </Reveal>

        {/* Interactive Workflow */}

        <Reveal distance={25}>

          <WorkflowTimeline className="mx-auto max-w-6xl" />

        </Reveal>

        {/* Connected Platforms Introduction */}

        <Reveal delay={0.15}>

          <div
            className="
              mx-auto mb-8 mt-16
              max-w-3xl text-center
              lg:mt-20
            "
          >

            <div
              className="
                mx-auto flex h-14 w-14
                items-center justify-center
                rounded-2xl bg-primary-soft
                text-primary
              "
            >
              <Layers
                size={28}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>

            <h3
              className="
                mt-5 font-heading text-2xl
                font-bold text-heading
                sm:text-3xl
              "
            >
              Two Platforms. One Connected Workflow.
            </h3>

            <p
              className="
                mt-4 text-sm leading-7
                text-body-text sm:text-base
              "
            >
              Explore the Web Admin Panel and Mobile
              Application, designed to support centralized
              group financial management.
            </p>

          </div>

        </Reveal>

        {/* Platform Navigation Cards */}

        <Stagger
          className="
            mx-auto grid max-w-5xl
            gap-5 md:grid-cols-2
          "
          staggerDelay={0.12}
        >

          {platformOptions.map((platform) => {
            const Icon = platform.icon;

            return (
              <StaggerItem key={platform.title}>

                <article
                  className="
                    group flex h-full flex-col
                    rounded-3xl border border-border
                    bg-surface p-6 shadow-card
                    transition-colors duration-300
                    hover:border-primary sm:p-8
                  "
                >

                  <div className="flex items-start gap-4">

                    <div
                      className="
                        flex h-14 w-14 shrink-0
                        items-center justify-center
                        rounded-2xl bg-primary-soft
                        text-primary
                        transition-transform duration-300
                        group-hover:scale-110
                        motion-reduce:transform-none
                      "
                    >
                      <Icon
                        size={28}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <div>

                      <h4
                        className="
                          font-heading text-lg
                          font-bold text-heading
                        "
                      >
                        {platform.title}
                      </h4>

                      <p
                        className="
                          mt-2 text-sm leading-7
                          text-body-text
                        "
                      >
                        {platform.description}
                      </p>

                    </div>

                  </div>

                  <div className="mt-auto pt-6">

                    <Button
                      href={platform.href}
                      variant="secondary"
                      rightIcon={
                        <ArrowRight
                          size={17}
                          aria-hidden="true"
                        />
                      }
                    >
                      {platform.buttonText}
                    </Button>

                  </div>

                </article>

              </StaggerItem>
            );
          })}

        </Stagger>

      </Container>

    </section>
  );
}
