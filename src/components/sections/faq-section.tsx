
import {
  CircleHelp,
  ArrowRight,
  ArrowUpRight,
  Monitor,
  Smartphone,
  Layers,
  BookOpen,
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

import { FAQAccordion } from
  "@/components/ui/faq-accordion";

import Link from "next/link";

const quickLinks = [
  {
    icon: Layers,
    title: "Financial Capabilities",
    description: "Explore all platform features.",
    href: "/#features",
  },
  {
    icon: Monitor,
    title: "Web Admin Panel",
    description: "Explore centralized administration.",
    href: "/#web-admin",
  },
  {
    icon: Smartphone,
    title: "Mobile Application",
    description: "Explore mobile financial management.",
    href: "/#mobile-app",
  },
  {
    icon: BookOpen,
    title: "How It Works",
    description: "Understand the platform workflow.",
    href: "/#how-it-works",
  },
];

export function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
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
          rounded-full bg-primary/10
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-40 -right-40 -z-10
          h-[450px] w-[450px]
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
                <CircleHelp
                  size={16}
                  aria-hidden="true"
                />
              }
            >
              Frequently Asked Questions
            </Badge>

            <h2
              id="faq-heading"
              className="
                mt-6 font-heading
                text-3xl font-extrabold
                leading-tight tracking-tight
                text-heading sm:text-4xl
                lg:text-5xl
              "
            >
              Everything You Need

              <span className="gradient-text mt-2 block">
                to Know About New Life.
              </span>
            </h2>

            <p
              className="
                mx-auto mt-5 max-w-3xl
                text-base leading-8
                text-body-text sm:text-lg
              "
            >
              Find answers to common questions about
              group administration, loan management,
              financial activities and the New Life
              digital ecosystem.
            </p>

          </div>

        </Reveal>

        {/* Main FAQ Layout */}

        <div
          className="
            grid min-w-0 items-start
            gap-10 lg:grid-cols-[0.7fr_1.3fr]
            lg:gap-14
          "
        >

          {/* Left Side — FAQ Introduction */}

          <div className="min-w-0">

            <Reveal direction="right">

              <div
                className="
                  relative isolate overflow-hidden
                  rounded-3xl bg-linear-to-br
                  from-[#064E3B] via-[#047857]
                  to-[#0F766E]
                  p-6 text-white shadow-xl
                  sm:p-8
                "
              >

                {/* Decorative Rings */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -right-24 -top-24 -z-10
                    h-72 w-72 rounded-full
                    border border-white/15
                  "
                />

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -right-12 -top-12 -z-10
                    h-72 w-72 rounded-full
                    border border-white/10
                  "
                />

                <div
                  className="
                    flex h-14 w-14
                    items-center justify-center
                    rounded-2xl border
                    border-white/20 bg-white/10
                  "
                >
                  <CircleHelp
                    size={30}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </div>

                <h3
                  className="
                    mt-6 font-heading
                    text-2xl font-extrabold
                    leading-tight text-white
                    sm:text-3xl
                  "
                >
                  Discover More About New Life.
                </h3>

                <p
                  className="
                    mt-4 text-sm leading-8
                    text-emerald-50
                  "
                >
                  Explore how our centralized
                  financial management platform
                  brings essential group operations
                  together through web and mobile
                  interfaces.
                </p>

                <div className="mt-7">

                  <Button
                    href="/#overview"
                    variant="accent"
                    rightIcon={
                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore New Life
                  </Button>

                </div>

              </div>

            </Reveal>

            {/* Quick Navigation */}

            <Reveal delay={0.1}>

              <div className="mb-5 mt-9">

                <h3
                  className="
                    font-heading text-lg
                    font-bold text-heading
                  "
                >
                  Explore Related Sections
                </h3>

                <p
                  className="
                    mt-2 text-sm leading-7
                    text-body-text
                  "
                >
                  Discover more information
                  about the platform.
                </p>

              </div>

            </Reveal>

            <Stagger
              className="space-y-3"
              staggerDelay={0.1}
            >

              {quickLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <StaggerItem key={item.title}>

                    <Link
                      href={item.href}
                      className="
                        group flex items-center
                        gap-3 rounded-2xl
                        border border-border
                        bg-surface p-4
                        transition-colors duration-300
                        hover:border-primary
                        hover:bg-primary-soft
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-ring
                      "
                    >

                      <div
                        className="
                          flex h-11 w-11 shrink-0
                          items-center justify-center
                          rounded-xl bg-primary-soft
                          text-primary
                        "
                      >
                        <Icon
                          size={22}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 flex-1">

                        <p
                          className="
                            text-sm font-bold
                            text-heading
                            group-hover:text-primary
                          "
                        >
                          {item.title}
                        </p>

                        <p
                          className="
                            mt-1 text-xs
                            leading-relaxed
                            text-body-text
                          "
                        >
                          {item.description}
                        </p>

                      </div>

                      <ArrowUpRight
                        size={18}
                        className="
                          shrink-0 text-primary
                          transition-transform
                          duration-300
                          group-hover:-translate-y-1
                          group-hover:translate-x-1
                          motion-reduce:transform-none
                        "
                        aria-hidden="true"
                      />

                    </Link>

                  </StaggerItem>
                );
              })}

            </Stagger>

          </div>

          {/* Right Side — Interactive FAQ */}

          <Reveal
            direction="left"
            distance={30}
            className="min-w-0"
          >

            <FAQAccordion />

          </Reveal>

        </div>

      </Container>

    </section>
  );
}
