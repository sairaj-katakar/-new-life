
import {
  ArrowRight,
  CheckCircle2,
  Layers,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Button,
} from "@/components/ui";

import {
  Reveal,
  Stagger,
  StaggerItem,
  Floating,
} from "@/components/animations";

import {
  platformAdvantages,
  connectedCapabilities,
} from "@/data/benefits-page";

export function PlatformAdvantages() {
  return (
    <section className="section-padding bg-background">

      <Container>

        <SectionHeading
          eyebrow="CONNECTED PLATFORM ADVANTAGES"
          title="Two Platforms. One Unified Experience."
          description="Explore the advantages of dedicated web administration and connected mobile financial management."
        />

        <Stagger className="grid gap-6 lg:grid-cols-2">

          {platformAdvantages.map((platform) => {
            const Icon = platform.icon;

            return (
              <StaggerItem
                key={platform.id}
                className="h-full min-w-0"
              >

                <article className="group flex h-full flex-col overflow-hidden rounded-[32px] border border-border bg-surface shadow-card transition-colors duration-300 hover:border-primary/40">

                  {/* Platform Illustration */}

                  <div className="relative isolate flex min-h-56 flex-col items-center justify-center overflow-hidden bg-linear-to-br from-[#064E3B] via-[#047857] to-[#0F766E] p-8 text-center">

                    <div
                      aria-hidden="true"
                      className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full border border-white/20"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute -bottom-20 -left-20 -z-10 h-64 w-64 rounded-full border border-white/15"
                    />

                    <Floating distance={7}>

                      <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/25 bg-white/10 shadow-xl backdrop-blur-sm">

                        <Icon
                          size={52}
                          strokeWidth={1.5}
                          className="text-[#F4D58D]"
                          aria-hidden="true"
                        />

                      </div>

                    </Floating>

                    <span className="mt-6 text-xs font-bold tracking-widest text-emerald-50">
                      {platform.eyebrow}
                    </span>

                  </div>

                  {/* Platform Information */}

                  <div className="flex flex-1 flex-col p-6 sm:p-8">

                    <h3 className="font-heading text-2xl font-extrabold text-heading sm:text-3xl">
                      {platform.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-body-text sm:text-base">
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

                          <span className="text-sm font-medium leading-6 text-heading">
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

                </article>

              </StaggerItem>
            );
          })}

        </Stagger>

        {/* Connected Capabilities Banner */}

        <Reveal className="mt-12">

          <div className="rounded-[28px] border border-border bg-surface-secondary p-6 sm:p-8">

            <div className="grid items-center gap-8 lg:grid-cols-2">

              <div className="flex flex-col items-start gap-4 sm:flex-row">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">

                  <Layers
                    size={28}
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <h3 className="font-heading text-xl font-extrabold text-heading">
                    Connected Financial Capabilities
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-body-text">
                    Essential group financial management
                    activities brought together through
                    the New Life ecosystem.
                  </p>

                </div>

              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                {connectedCapabilities.map((capability) => {
                  const Icon = capability.icon;

                  return (
                    <div
                      key={capability.title}
                      className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface p-4 text-center transition-colors hover:border-primary/40"
                    >

                      <Icon
                        size={26}
                        strokeWidth={1.8}
                        className="text-primary"
                        aria-hidden="true"
                      />

                      <span className="text-xs font-bold text-heading">
                        {capability.title}
                      </span>

                    </div>
                  );
                })}

              </div>

            </div>

          </div>

        </Reveal>

      </Container>
    </section>
  );
}
