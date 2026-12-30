
import {
  Monitor,
  Smartphone,
  Layers,
  Users,
  BookOpen,
  ChartPie,
  ArrowRight,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Button,
} from "@/components/ui";

import {
  Reveal,
  Floating,
  Counter,
  Stagger,
  StaggerItem,
} from "@/components/animations";

const platforms = [
  {
    title: "Web Admin Panel",
    description: "Centralized group administration",
    icon: Monitor,
    href: "/web-admin",
  },
  {
    title: "Mobile Application",
    description: "Connected mobile financial management",
    icon: Smartphone,
    href: "/mobile-app",
  },
];

const ecosystemCapabilities = [
  {
    title: "Group Management",
    icon: Users,
  },
  {
    title: "Financial Records",
    icon: BookOpen,
  },
  {
    title: "Profit Sharing",
    icon: ChartPie,
  },
];

export function ConnectedEcosystem() {
  return (
    <section className="section-padding bg-background">

      <Container>

        <SectionHeading
          eyebrow="CONNECTED ECOSYSTEM"
          title="Two Platforms. One Financial Ecosystem."
          description="Explore how the New Life Web Admin Panel and Mobile Application support centralized group financial management."
        />

        <Reveal>

          <div className="relative isolate overflow-hidden rounded-[32px] border border-border bg-surface p-5 shadow-card sm:p-10 lg:p-14">

            {/* Decorative Background */}

            <div
              aria-hidden="true"
              className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-25"
            />

            {/* Connected Platforms */}

            <Stagger className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 sm:gap-6">

              {platforms.map((platform) => {
                const Icon = platform.icon;

                return (
                  <StaggerItem key={platform.title}>

                    <div className="h-full rounded-2xl border border-border bg-background p-5 text-center sm:p-7">

                      <Floating distance={5}>

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">

                          <Icon
                            size={32}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />

                        </div>

                      </Floating>

                      <h3 className="mt-5 font-heading text-xl font-bold text-heading">
                        {platform.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-body-text">
                        {platform.description}
                      </p>

                      <div className="mt-5">

                        <Button
                          href={platform.href}
                          variant="secondary"
                          size="sm"
                          rightIcon={
                            <ArrowRight size={16} />
                          }
                        >
                          Explore Platform
                        </Button>

                      </div>

                    </div>

                  </StaggerItem>
                );
              })}

            </Stagger>

            {/* Platform Connection */}

            <div
              aria-hidden="true"
              className="relative mx-auto h-20 max-w-4xl"
            >

              <svg
                viewBox="0 0 400 80"
                preserveAspectRatio="none"
                className="hidden h-full w-full text-primary sm:block"
              >

                <path
                  d="M100 0 V30 H300 V0 M200 30 V80"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  vectorEffect="non-scaling-stroke"
                />

              </svg>

              <div className="mx-auto h-full w-px border-l border-dashed border-primary/60 sm:hidden" />

            </div>

            {/* Central Ecosystem */}

            <div className="mx-auto max-w-lg rounded-[28px] bg-linear-to-br from-[#064E3B] via-[#047857] to-[#0F766E] p-7 text-center text-white shadow-xl sm:p-9">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">

                <Layers
                  size={34}
                  strokeWidth={1.7}
                  className="text-[#F4D58D]"
                  aria-hidden="true"
                />

              </div>

              <h3 className="mt-5 font-heading text-3xl font-extrabold text-white">
                New Life
              </h3>

              <p className="mt-2 text-sm text-emerald-100">
                Centralized Financial Ecosystem
              </p>

              <div className="mt-6 border-t border-white/20 pt-6">

                <div className="font-heading text-4xl font-extrabold text-[#F4D58D] sm:text-5xl">

                  <Counter
                    value={1000}
                    suffix="+"
                  />

                </div>

                <p className="mt-2 text-sm font-medium text-white">
                  Designed Group Capacity
                </p>

              </div>

            </div>

            {/* Capability Connections */}

            <div
              aria-hidden="true"
              className="relative mx-auto h-20 max-w-4xl"
            >

              <svg
                viewBox="0 0 600 80"
                preserveAspectRatio="none"
                className="hidden h-full w-full text-primary sm:block"
              >

                <path
                  d="M300 0 V40 H100 V80 M300 40 V80 M300 40 H500 V80"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  vectorEffect="non-scaling-stroke"
                />

              </svg>

              <div className="mx-auto h-full w-px border-l border-dashed border-primary/60 sm:hidden" />

            </div>

            {/* Connected Capabilities */}

            <Stagger className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">

              {ecosystemCapabilities.map((capability) => {
                const Icon = capability.icon;

                return (
                  <StaggerItem key={capability.title}>

                    <div className="flex h-full flex-col items-center gap-4 rounded-2xl border border-border bg-background p-5 text-center transition-colors duration-300 hover:border-primary/40">

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">

                        <Icon
                          size={25}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </div>

                      <h4 className="text-sm font-bold text-heading">
                        {capability.title}
                      </h4>

                    </div>

                  </StaggerItem>
                );
              })}

            </Stagger>

            <p className="mt-8 text-center text-xs leading-6 text-body-text">
              Conceptual illustration of the New Life
              platform ecosystem and its management
              capabilities.
            </p>

          </div>

        </Reveal>

      </Container>

    </section>
  );
}
