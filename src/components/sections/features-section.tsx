
import {
  ArrowUpRight,
  ArrowRight,
  Landmark,
  Wallet,
  Users,
  Layers,
  Monitor,
  Smartphone,
  Network,
  CheckCircle2,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Badge,
  Button,
} from "@/components/ui";

import {
  Reveal,
  Stagger,
  StaggerItem,
  InteractiveCard,
  Counter,
} from "@/components/animations";

import {
  financialFeatures,
  loanTypes,
} from "@/data/features";

import { cn } from "@/lib/utils";

const toneClasses = {
  emerald: "bg-primary-soft text-primary",
  teal: "bg-secondary/10 text-secondary",
  gold: "bg-accent/15 text-heading",
};

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-24 border-y border-border
        bg-surface-secondary
        py-16 sm:py-24 lg:py-28
      "
    >
      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-48 top-0 -z-10
          h-[450px] w-[450px]
          rounded-full bg-primary/10 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-48 -left-48 -z-10
          h-[450px] w-[450px]
          rounded-full bg-secondary/10 blur-3xl
        "
      />

      <Container>

        {/* Section Heading */}

        <Reveal>
          <div className="mx-auto mb-12 max-w-4xl text-center">

            <Badge
              icon={
                <Layers
                  size={15}
                  aria-hidden="true"
                />
              }
            >
              Our Financial Capabilities
            </Badge>

            <h2
              id="features-heading"
              className="
                mt-6 font-heading
                text-3xl font-extrabold
                leading-tight tracking-tight
                text-heading sm:text-4xl
                lg:text-5xl
              "
            >
              Everything Your Groups Need.

              <span className="gradient-text mt-2 block">
                One Powerful Platform.
              </span>
            </h2>

            <p
              className="
                mx-auto mt-5 max-w-2xl
                text-base leading-8
                text-body-text sm:text-lg
              "
            >
              From loan management to profit sharing,
              New Life brings essential group financial
              activities together through one
              centralized digital platform.
            </p>

          </div>
        </Reveal>

        {/* Primary Bento Grid */}

        <Stagger
          className="
            grid grid-cols-1 gap-5
            md:grid-cols-2
            lg:grid-cols-12 lg:gap-6
          "
        >

          {/* Featured Loan Management Card */}

          <StaggerItem
            className="
              md:col-span-2
              lg:col-span-6 lg:row-span-2
            "
          >
            <article
              id="loan-management"
              className="
                group relative isolate
                flex h-full min-h-[420px]
                scroll-mt-24 flex-col
                overflow-hidden rounded-3xl
                bg-linear-to-br
                from-[#064E3B]
                via-[#047857]
                to-[#0F766E]
                p-6 text-white
                shadow-xl
                sm:p-9 lg:p-10
              "
            >

              {/* Decorative Shapes */}

              <div
                aria-hidden="true"
                className="
                  absolute -right-20 -top-20
                  -z-10 h-72 w-72
                  rounded-full border
                  border-white/15
                "
              />

              <div
                aria-hidden="true"
                className="
                  absolute -right-12 -top-12
                  -z-10 h-72 w-72
                  rounded-full border
                  border-white/10
                "
              />

              <div
                aria-hidden="true"
                className="
                  absolute -bottom-32 -right-24
                  -z-10 h-80 w-80
                  rounded-full bg-white/10
                  blur-3xl
                "
              />

              {/* Card Header */}

              <div className="flex items-start justify-between gap-4">

                <div
                  className="
                    flex h-14 w-14
                    items-center justify-center
                    rounded-2xl border
                    border-white/20
                    bg-white/10
                  "
                >
                  <Landmark
                    size={29}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </div>

                <span
                  className="
                    rounded-full border
                    border-white/20
                    bg-white/10 px-3 py-1.5
                    text-[10px] font-semibold
                    uppercase tracking-wider
                    text-white
                  "
                >
                  Core Capability
                </span>

              </div>

              <h3
                className="
                  mt-7 font-heading
                  text-2xl font-bold
                  text-white sm:text-3xl
                "
              >
                Loan Management
              </h3>

              <p
                className="
                  mt-4 max-w-lg
                  text-sm leading-7
                  text-emerald-50
                  sm:text-base
                "
              >
                Manage and issue Sanga Loans and
                Bank Loans through the Web Admin
                Panel and Mobile Application.
              </p>

              {/* Loan Types */}

              <div className="mt-7 space-y-3">

                {loanTypes.map((loan) => (
                  <div
                    key={loan.id}
                    id={loan.id}
                    className="
                      flex scroll-mt-24
                      items-center gap-4
                      rounded-2xl border
                      border-white/20
                      bg-white/10 p-4
                      transition-colors
                      duration-300
                      hover:bg-white/20
                    "
                  >

                    <div
                      className="
                        flex h-11 w-11 shrink-0
                        items-center justify-center
                        rounded-xl bg-white/15
                        text-emerald-100
                      "
                    >
                      <Wallet
                        size={22}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0 flex-1">

                      <h4 className="font-semibold text-white">
                        {loan.title}
                      </h4>

                      <p
                        className="
                          mt-1 text-xs
                          leading-relaxed
                          text-emerald-50
                        "
                      >
                        {loan.description}
                      </p>

                    </div>

                    <CheckCircle2
                      size={21}
                      className="shrink-0 text-emerald-200"
                      aria-hidden="true"
                    />

                  </div>
                ))}

              </div>

              {/* Supported Platforms */}

              <div
                className="
                  mt-auto flex flex-wrap
                  items-center gap-4 pt-8
                  text-xs font-medium
                  text-emerald-50
                "
              >

                <span className="flex items-center gap-2">

                  <Monitor
                    size={17}
                    aria-hidden="true"
                  />

                  Web Admin Panel

                </span>

                <span className="flex items-center gap-2">

                  <Smartphone
                    size={17}
                    aria-hidden="true"
                  />

                  Mobile Application

                </span>

              </div>

            </article>
          </StaggerItem>

          {/* Centralized Group Management */}

          <StaggerItem className="md:col-span-2 lg:col-span-6">

            <InteractiveCard className="rounded-3xl p-6 sm:p-8">

              <article
                id="group-management"
                className="scroll-mt-24"
              >

                <div
                  className="
                    flex flex-col gap-6
                    sm:flex-row sm:items-center
                    sm:justify-between
                  "
                >

                  <div className="max-w-sm">

                    <div
                      className="
                        flex h-12 w-12
                        items-center justify-center
                        rounded-xl bg-primary-soft
                        text-primary
                      "
                    >
                      <Users
                        size={25}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <h3
                      className="
                        mt-5 font-heading
                        text-xl font-bold
                        text-heading
                      "
                    >
                      Group Management
                    </h3>

                    <p
                      className="
                        mt-3 text-sm leading-7
                        text-body-text
                      "
                    >
                      Manage multiple groups and
                      financial activities through
                      one centralized platform.
                    </p>

                  </div>

                  <div
                    className="
                      rounded-2xl border
                      border-border
                      bg-surface-secondary
                      p-5 text-center
                      sm:min-w-[170px]
                    "
                  >

                    <Network
                      size={27}
                      className="mx-auto text-primary"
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
                        mt-2 text-xs
                        font-medium text-body-text
                      "
                    >
                      Designed Group Capacity
                    </p>

                  </div>

                </div>

              </article>

            </InteractiveCard>

          </StaggerItem>

          {/* Transactions and Reports Cards */}

          {financialFeatures.slice(0, 2).map((feature) => {
            const Icon = feature.icon;

            return (
              <StaggerItem
                key={feature.id}
                className="lg:col-span-3"
              >

                <InteractiveCard className="rounded-3xl p-6">

                  <article
                    id={feature.id}
                    className="h-full scroll-mt-24"
                  >

                    <div className="flex items-start justify-between">

                      <div
                        className={cn(
                          "flex h-12 w-12 items-center",
                          "justify-center rounded-xl",
                          "transition-transform duration-300",
                          "group-hover:scale-110",
                          "motion-reduce:transform-none",
                          toneClasses[feature.tone]
                        )}
                      >
                        <Icon
                          size={25}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>

                      <ArrowUpRight
                        size={19}
                        aria-hidden="true"
                        className="
                          text-primary opacity-50
                          transition-all duration-300
                          group-hover:-translate-y-1
                          group-hover:translate-x-1
                          group-hover:opacity-100
                          motion-reduce:transform-none
                        "
                      />

                    </div>

                    <h3
                      className="
                        mt-5 font-heading
                        text-lg font-bold
                        text-heading
                      "
                    >
                      {feature.title}
                    </h3>

                    <p
                      className="
                        mt-3 text-sm
                        leading-7 text-body-text
                      "
                    >
                      {feature.description}
                    </p>

                  </article>

                </InteractiveCard>

              </StaggerItem>
            );
          })}

          {/* Remaining Financial Capabilities */}

          {financialFeatures.slice(2).map((feature) => {
            const Icon = feature.icon;

            return (
              <StaggerItem
                key={feature.id}
                className="lg:col-span-3"
              >

                <InteractiveCard
                  className="
                    min-h-[240px]
                    rounded-3xl p-6 sm:p-7
                  "
                >

                  <article
                    id={feature.id}
                    className="
                      flex h-full
                      scroll-mt-24 flex-col
                    "
                  >

                    <div className="flex items-start justify-between">

                      <div
                        className={cn(
                          "flex h-14 w-14",
                          "items-center justify-center",
                          "rounded-2xl",
                          "transition-transform duration-300",
                          "group-hover:scale-110",
                          "motion-reduce:transform-none",
                          toneClasses[feature.tone]
                        )}
                      >
                        <Icon
                          size={28}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </div>

                      <ArrowUpRight
                        size={20}
                        aria-hidden="true"
                        className="
                          text-primary opacity-50
                          transition-all duration-300
                          group-hover:-translate-y-1
                          group-hover:translate-x-1
                          group-hover:opacity-100
                          motion-reduce:transform-none
                        "
                      />

                    </div>

                    <h3
                      className="
                        mt-6 font-heading
                        text-xl font-bold
                        text-heading
                      "
                    >
                      {feature.title}
                    </h3>

                    <p
                      className="
                        mt-3 text-sm
                        leading-7 text-body-text
                      "
                    >
                      {feature.description}
                    </p>

                    <div className="mt-auto pt-6">

                      <div
                        aria-hidden="true"
                        className="
                          h-1 w-10 rounded-full
                          bg-primary/40
                          transition-all duration-500
                          group-hover:w-20
                          group-hover:bg-primary
                          motion-reduce:transition-none
                        "
                      />

                    </div>

                  </article>

                </InteractiveCard>

              </StaggerItem>
            );
          })}

        </Stagger>

        {/* Connected Platforms Banner */}

        <Reveal delay={0.2}>

          <div
            className="
              mt-8 flex flex-col gap-6
              rounded-3xl border border-border
              bg-surface p-6 sm:p-8
              lg:flex-row lg:items-center
              lg:justify-between
            "
          >

            <div className="flex items-start gap-4">

              <div
                className="
                  hidden h-14 w-14 shrink-0
                  items-center justify-center
                  rounded-2xl bg-primary-soft
                  text-primary sm:flex
                "
              >
                <Layers
                  size={28}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <div>

                <h3
                  className="
                    font-heading text-xl
                    font-bold text-heading
                  "
                >
                  Two Platforms. One Financial Ecosystem.
                </h3>

                <p
                  className="
                    mt-2 max-w-2xl
                    text-sm leading-7
                    text-body-text
                  "
                >
                  Explore the Web Admin Panel
                  and Mobile Application designed
                  for centralized group financial
                  management.
                </p>

              </div>

            </div>

            <div className="flex shrink-0 flex-wrap gap-3">

              <Button
                href="/#web-admin"
                variant="primary"
                rightIcon={
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                  />
                }
              >
                Web Admin
              </Button>

              <Button
                href="/#mobile-app"
                variant="secondary"
                leftIcon={
                  <Smartphone
                    size={17}
                    aria-hidden="true"
                  />
                }
              >
                Mobile App
              </Button>

            </div>

          </div>

        </Reveal>

      </Container>
    </section>
  );
}
