
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Users,
  Monitor,
  Smartphone,
} from "lucide-react";

import {
  Container,
  Badge,
  Button,
} from "@/components/ui";

import {
  Reveal,
  Counter,
  MagneticButton,
} from "@/components/animations";

import { DashboardPreview } from
  "@/components/ui/dashboard-preview";

import { MobilePreview } from
  "@/components/ui/mobile-preview";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="
        hero-background relative isolate
        overflow-hidden
        border-b border-border
        py-16 sm:py-20 lg:py-28
      "
    >
      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="
          grid-background pointer-events-none
          absolute inset-0 -z-10 opacity-40
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-0 -z-10
          h-[500px] w-[500px]
          rounded-full bg-primary/10 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-48 -left-32 -z-10
          h-[400px] w-[400px]
          rounded-full bg-secondary/10 blur-3xl
        "
      />

      <Container>

        <div
          className="
            grid items-center gap-14
            lg:grid-cols-[0.95fr_1.05fr]
            lg:gap-10
          "
        >
          {/* Left Side — Hero Content */}

          <div className="relative z-10">

            <Reveal>

              <Badge
                icon={
                  <Layers
                    size={15}
                    aria-hidden="true"
                  />
                }
              >
                Centralized Financial Management
              </Badge>

            </Reveal>

            <Reveal delay={0.1}>

              <h1
                id="hero-heading"
                className="
                  mt-7 font-heading
                  text-4xl font-extrabold
                  leading-[1.12] tracking-tight
                  text-heading sm:text-5xl
                  xl:text-6xl 2xl:text-7xl
                "
              >
                Empowering Groups.

                <span className="gradient-text mt-2 block">
                  Simplifying Finance.
                </span>
              </h1>

            </Reveal>

            <Reveal delay={0.2}>

              <p
                className="
                  mt-6 max-w-xl
                  text-base leading-8
                  text-body-text sm:text-lg
                "
              >
                New Life brings group management,
                Sanga Loans, Bank Loans, financial
                transactions, reports and profit
                sharing together through one
                centralized digital platform.
              </p>

            </Reveal>

            {/* Hero CTA Buttons */}

            <Reveal delay={0.3}>

              <div
                className="
                  mt-8 flex flex-wrap
                  items-center gap-4
                "
              >
                <MagneticButton>

                  <Button
                    href="/#features"
                    size="lg"
                    rightIcon={
                      <ArrowUpRight
                        size={20}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore Platform
                  </Button>

                </MagneticButton>

                <Button
                  href="/#how-it-works"
                  variant="secondary"
                  size="lg"
                  rightIcon={
                    <ArrowRight
                      size={19}
                      aria-hidden="true"
                    />
                  }
                >
                  How It Works
                </Button>
              </div>

            </Reveal>

            {/* Platform Information */}

            <Reveal delay={0.4}>

              <div
                className="
                  mt-10 grid max-w-lg
                  grid-cols-2 gap-5
                  border-t border-border pt-7
                "
              >
                <div>

                  <Users
                    size={23}
                    strokeWidth={1.8}
                    className="text-primary"
                    aria-hidden="true"
                  />

                  <p
                    className="
                      mt-3 font-heading
                      text-3xl font-extrabold
                      text-primary sm:text-4xl
                    "
                  >
                    <Counter
                      value={1000}
                      suffix="+"
                    />
                  </p>

                  <p
                    className="
                      mt-2 text-xs font-medium
                      leading-relaxed text-body-text
                      sm:text-sm
                    "
                  >
                    Designed Group Capacity
                  </p>

                </div>

                <div className="border-l border-border pl-5">

                  <div className="flex items-center gap-2">

                    <Monitor
                      size={23}
                      strokeWidth={1.8}
                      className="text-primary"
                      aria-hidden="true"
                    />

                    <Smartphone
                      size={20}
                      strokeWidth={1.8}
                      className="text-primary"
                      aria-hidden="true"
                    />

                  </div>

                  <p
                    className="
                      mt-3 font-heading
                      text-3xl font-extrabold
                      text-primary sm:text-4xl
                    "
                  >
                    02
                  </p>

                  <p
                    className="
                      mt-2 text-xs font-medium
                      leading-relaxed text-body-text
                      sm:text-sm
                    "
                  >
                    Connected Platforms
                  </p>

                </div>
              </div>

            </Reveal>

          </div>

          {/* Right Side — Product Visualization */}

          <Reveal
            direction="left"
            delay={0.2}
            distance={35}
          >
            <div
              className="
                relative mx-auto
                max-w-[650px]
                pb-6 sm:pb-16 sm:pr-16
              "
            >
              {/* Product Background Glow */}

              <div
                aria-hidden="true"
                className="
                  absolute inset-8
                  rounded-full bg-primary/15
                  blur-3xl
                "
              />

              {/* Dashboard Preview */}

              <DashboardPreview
                className="relative z-10"
              />

              {/* Mobile Application Preview */}

              <div
                className="
                  relative z-20 mx-auto mt-6
                  w-fit sm:absolute sm:bottom-0
                  sm:right-0 sm:mt-0
                "
              >
                <MobilePreview />
              </div>

            </div>
          </Reveal>

        </div>

        {/* Platform Capability Strip */}

        <Reveal delay={0.2}>

          <div
            className="
              mt-14 grid grid-cols-1
              gap-3 rounded-2xl
              border border-border
              bg-surface p-4
              sm:grid-cols-3 sm:p-5
              lg:mt-20
            "
          >
            {[
              {
                icon: Users,
                title: "Centralized Management",
                description: "Multiple groups, one platform",
              },
              {
                icon: Monitor,
                title: "Web Admin Panel",
                description: "Group financial administration",
              },
              {
                icon: Smartphone,
                title: "Mobile Application",
                description: "Financial management on mobile",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="
                    flex items-center gap-3
                    rounded-xl p-3
                    transition-colors duration-300
                    hover:bg-primary-soft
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

                  <div>
                    <p
                      className="
                        text-sm font-semibold
                        text-heading
                      "
                    >
                      {item.title}
                    </p>

                    <p
                      className="
                        mt-1 text-xs leading-relaxed
                        text-body-text
                      "
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </Reveal>

      </Container>
    </section>
  );
}