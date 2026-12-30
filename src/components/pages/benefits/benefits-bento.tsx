
import {
  Network,
  Users,
  ArrowUpRight,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Button,
} from "@/components/ui";

import {
  Reveal,
  Counter,
  Floating,
  Stagger,
  StaggerItem,
  InteractiveCard,
} from "@/components/animations";

import { benefitCards } from "@/data/benefits-page";

export function BenefitsBento() {
  return (
    <section
      id="benefits-overview"
      className="section-padding scroll-mt-28 bg-background"
    >
      <Container>
        <SectionHeading
          eyebrow="THE NEW LIFE ADVANTAGE"
          title="One Platform. Multiple Advantages."
          description="Discover the benefits of bringing group administration and financial management capabilities into one connected ecosystem."
        />

        {/* Premium Capacity Showcase */}

        <Reveal className="mb-6">
          <div className="relative isolate overflow-hidden rounded-[32px] bg-linear-to-br from-[#064E3B] via-[#047857] to-[#0F766E] p-6 text-white sm:p-10 lg:p-12">

            {/* Decorative Background */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-28 -z-10 h-96 w-96 rounded-full border border-white/20"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl"
            />

            <div className="grid items-center gap-10 lg:grid-cols-2">

              {/* Capacity Information */}

              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white">

                  <Network
                    size={16}
                    aria-hidden="true"
                  />

                  DESIGNED FOR MULTIPLE GROUPS

                </span>

                <div className="mt-7 font-heading text-6xl font-extrabold tracking-tight text-[#F4D58D] sm:text-7xl lg:text-8xl">

                  <Counter
                    value={1000}
                    suffix="+"
                  />

                </div>

                <h3 className="mt-4 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  Designed Group Capacity
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-8 text-emerald-50 sm:text-base">
                  New Life is designed to support the
                  centralized administration of multiple
                  groups and their associated financial
                  activities through one connected
                  management ecosystem.
                </p>

                <div className="mt-7">
                  <Button
                    href="/web-admin"
                    variant="accent"
                    size="lg"
                    rightIcon={
                      <ArrowUpRight
                        size={19}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore Group Management
                  </Button>
                </div>
              </div>

              {/* Group Network Illustration */}

              <div
                aria-hidden="true"
                className="relative mx-auto aspect-square w-full max-w-90"
              >
                <svg
                  viewBox="0 0 320 320"
                  className="absolute inset-0 h-full w-full"
                >
                  <circle
                    cx="160"
                    cy="160"
                    r="120"
                    fill="none"
                    stroke="rgba(255,255,255,0.18)"
                    strokeDasharray="6 6"
                  />

                  <circle
                    cx="160"
                    cy="160"
                    r="85"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                  />

                  {Array.from({ length: 8 }, (_, index) => {
                    const angle =
                      (index * Math.PI) / 4 - Math.PI / 2;

                    const x =
                      160 + 120 * Math.cos(angle);

                    const y =
                      160 + 120 * Math.sin(angle);

                    return (
                      <line
                        key={index}
                        x1="160"
                        y1="160"
                        x2={x}
                        y2={y}
                        stroke="rgba(255,255,255,0.45)"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                    );
                  })}
                </svg>

                {/* Central Platform */}

                <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                  <Floating distance={5}>
                    <div className="flex h-24 w-24 flex-col items-center justify-center rounded-3xl bg-[#F4D58D] text-[#102B25] shadow-xl sm:h-28 sm:w-28">

                      <Network
                        size={34}
                        strokeWidth={1.8}
                      />

                      <span className="mt-2 text-xs font-extrabold">
                        NEW LIFE
                      </span>

                    </div>
                  </Floating>
                </div>

                {/* Group Nodes */}

                {Array.from({ length: 8 }, (_, index) => {
                  const angle =
                    (index * Math.PI) / 4 - Math.PI / 2;

                  const left =
                    50 + 37.5 * Math.cos(angle);

                  const top =
                    50 + 37.5 * Math.sin(angle);

                  return (
                    <div
                      key={index}
                      style={{
                        left: `${left}%`,
                        top: `${top}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <Floating
                        distance={4}
                        delay={index * 0.15}
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-[#0F766E] text-white shadow-lg sm:h-14 sm:w-14">

                          <Users
                            size={23}
                            strokeWidth={1.7}
                          />

                        </div>
                      </Floating>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        </Reveal>

        {/* Benefits Grid */}

        <Stagger
          staggerDelay={0.08}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {benefitCards.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <StaggerItem
                key={benefit.id}
                className="h-full min-w-0"
              >
                <InteractiveCard className="p-6 sm:p-8">

                  <article className="flex h-full flex-col">

                    <div className="flex items-center justify-between gap-3">

                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">

                        <Icon
                          size={28}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </div>

                      <span
                        aria-hidden="true"
                        className="font-heading text-4xl font-extrabold text-primary/20"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                    <h3 className="mt-6 font-heading text-xl font-extrabold leading-tight text-heading">
                      {benefit.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-body-text">
                      {benefit.description}
                    </p>

                    <div className="mt-auto pt-7">
                      <div
                        aria-hidden="true"
                        className="h-1 w-10 rounded-full bg-primary transition-all duration-500 group-hover:w-20 motion-reduce:transition-none"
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
