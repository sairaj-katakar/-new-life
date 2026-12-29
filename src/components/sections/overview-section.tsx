
import {
  ArrowRight,
  Network,
  Users,
  Layers,
  Monitor,
  Smartphone,
  BookOpen,
  Landmark,
  ChartPie,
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
  Counter,
} from "@/components/animations";

import { GroupNetwork } from
  "@/components/ui/group-network";

const overviewCapabilities = [
  {
    icon: Users,
    title: "Multiple Group Management",
    description:
      "Manage multiple groups through one centralized digital platform.",
  },
  {
    icon: Landmark,
    title: "Centralized Financial Operations",
    description:
      "Manage Sanga Loans, Bank Loans and group financial transactions.",
  },
  {
    icon: BookOpen,
    title: "Organized Financial Records",
    description:
      "Maintain financial reports, ledgers and group-related records.",
  },
  {
    icon: ChartPie,
    title: "Profit Sharing Management",
    description:
      "Manage profit-sharing calculations and distribution.",
  },
];

export function OverviewSection() {
  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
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
          pointer-events-none absolute
          -left-40 top-1/3 -z-10
          h-[450px] w-[450px]
          rounded-full bg-primary/10 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          grid-background pointer-events-none
          absolute inset-0 -z-10 opacity-20
        "
      />

      <Container>

        {/* Section Introduction */}

        <Reveal>
          <div className="mx-auto mb-12 max-w-4xl text-center">

            <Badge
              icon={
                <Network
                  size={15}
                  aria-hidden="true"
                />
              }
            >
              Built for Centralized Management
            </Badge>

            <h2
              id="overview-heading"
              className="
                mt-6 font-heading
                text-3xl font-extrabold
                leading-tight tracking-tight
                text-heading sm:text-4xl
                lg:text-5xl
              "
            >
              Multiple Groups.

              <span className="gradient-text mt-2 block">
                One Powerful Ecosystem.
              </span>
            </h2>

            <p
              className="
                mx-auto mt-5 max-w-2xl
                text-base leading-8
                text-body-text sm:text-lg
              "
            >
              New Life brings group administration
              and financial activities together
              through a centralized platform
              designed to manage 1,000+ groups.
            </p>

          </div>
        </Reveal>

        {/* Main Overview Layout */}

        <div
          className="
            grid items-center gap-10
            lg:grid-cols-2 lg:gap-16
          "
        >

          {/* Left Side — Network Visualization */}

          <Reveal
            direction="right"
            distance={35}
          >
            <GroupNetwork className="shadow-card" />
          </Reveal>

          {/* Right Side — Platform Information */}

          <div>

            <Reveal direction="left">

              <p className="eyebrow-text">
                One Connected Platform
              </p>

              <h3
                className="
                  mt-4 font-heading
                  text-2xl font-bold
                  leading-tight text-heading
                  sm:text-3xl lg:text-4xl
                "
              >
                Simplifying Financial Management
                Across Groups.
              </h3>

              <p
                className="
                  mt-5 text-base
                  leading-8 text-body-text
                "
              >
                A unified approach to managing
                multiple groups, financial operations
                and administrative activities through
                the Web Admin Panel and Mobile
                Application.
              </p>

            </Reveal>

            {/* Overview Capabilities */}

            <Stagger
              className="mt-8 space-y-4"
              staggerDelay={0.1}
            >

              {overviewCapabilities.map((item) => {
                const Icon = item.icon;

                return (
                  <StaggerItem key={item.title}>

                    <article
                      className="
                        group flex items-start gap-4
                        rounded-2xl border
                        border-transparent p-3
                        transition-colors duration-300
                        hover:border-border
                        hover:bg-surface
                      "
                    >

                      <div
                        className="
                          flex h-12 w-12 shrink-0
                          items-center justify-center
                          rounded-xl bg-primary-soft
                          text-primary
                          transition-transform
                          duration-300
                          group-hover:scale-110
                          motion-reduce:transform-none
                        "
                      >
                        <Icon
                          size={23}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>

                      <div>

                        <h4
                          className="
                            font-semibold text-heading
                          "
                        >
                          {item.title}
                        </h4>

                        <p
                          className="
                            mt-1 text-sm
                            leading-7 text-body-text
                          "
                        >
                          {item.description}
                        </p>

                      </div>

                    </article>

                  </StaggerItem>
                );
              })}

            </Stagger>

            <Reveal delay={0.2}>

              <div className="mt-7">

                <Button
                  href="/#features"
                  size="lg"
                  rightIcon={
                    <ArrowRight
                      size={19}
                      aria-hidden="true"
                    />
                  }
                >
                  Explore Financial Capabilities
                </Button>

              </div>

            </Reveal>

          </div>

        </div>

        {/* Platform Capacity Banner */}

        <Reveal delay={0.2}>

          <div
            className="
              relative mt-14 overflow-hidden
              rounded-3xl border border-border
              bg-surface-secondary
              p-6 sm:p-9 lg:mt-20
            "
          >

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-24 -top-24
                h-72 w-72 rounded-full
                bg-primary/10 blur-3xl
              "
            />

            <div
              className="
                relative grid gap-8
                sm:grid-cols-3
              "
            >

              {/* Designed Group Capacity */}

              <div
                className="
                  text-center
                  sm:border-r sm:border-border
                  sm:pr-6
                "
              >

                <Users
                  size={28}
                  strokeWidth={1.7}
                  className="mx-auto text-primary"
                  aria-hidden="true"
                />

                <p
                  className="
                    mt-4 font-heading
                    text-4xl font-extrabold
                    text-primary lg:text-5xl
                  "
                >
                  <Counter
                    value={1000}
                    suffix="+"
                  />
                </p>

                <p className="mt-3 font-semibold text-heading">
                  Designed Group Capacity
                </p>

                <p
                  className="
                    mt-2 text-xs leading-relaxed
                    text-body-text
                  "
                >
                  Built for multi-group administration
                </p>

              </div>

              {/* Connected Platforms */}

              <div
                className="
                  border-t border-border pt-7
                  text-center sm:border-t-0
                  sm:border-r sm:pt-0 sm:pr-6
                "
              >

                <div className="flex justify-center gap-2">

                  <Monitor
                    size={28}
                    strokeWidth={1.7}
                    className="text-primary"
                    aria-hidden="true"
                  />

                  <Smartphone
                    size={25}
                    strokeWidth={1.7}
                    className="text-primary"
                    aria-hidden="true"
                  />

                </div>

                <p
                  className="
                    mt-4 font-heading
                    text-4xl font-extrabold
                    text-primary lg:text-5xl
                  "
                >
                  02
                </p>

                <p className="mt-3 font-semibold text-heading">
                  Connected Platforms
                </p>

                <p
                  className="
                    mt-2 text-xs leading-relaxed
                    text-body-text
                  "
                >
                  Web Admin and Mobile Application
                </p>

              </div>

              {/* Centralized Ecosystem */}

              <div
                className="
                  border-t border-border pt-7
                  text-center sm:border-t-0
                  sm:pt-0
                "
              >

                <Layers
                  size={28}
                  strokeWidth={1.7}
                  className="mx-auto text-primary"
                  aria-hidden="true"
                />

                <p
                  className="
                    mt-4 font-heading
                    text-4xl font-extrabold
                    text-primary lg:text-5xl
                  "
                >
                  01
                </p>

                <p className="mt-3 font-semibold text-heading">
                  Centralized Ecosystem
                </p>

                <p
                  className="
                    mt-2 text-xs leading-relaxed
                    text-body-text
                  "
                >
                  Unified group financial management
                </p>

              </div>

            </div>

          </div>

        </Reveal>

      </Container>

    </section>
  );
}
