
import {
  Monitor,
  Smartphone,
  ArrowRight,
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
  InteractiveCard,
  Floating,
} from "@/components/animations";

import { mobileBenefits } from "@/data/mobile-app-page";

export function MobileBenefits() {
  return (
    <section className="section-padding bg-background">

      <Container>

        <SectionHeading
          eyebrow="WHY NEW LIFE MOBILE"
          title="Designed for a Connected Mobile Experience."
          description="Explore the advantages of bringing group financial management capabilities into a dedicated mobile platform."
        />

        {/* Mobile Benefits Grid */}

        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {mobileBenefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <StaggerItem
                key={benefit.id}
                className="h-full"
              >

                <InteractiveCard className="p-6 sm:p-8">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">

                    <Icon
                      size={28}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />

                  </div>

                  <h3 className="mt-6 font-heading text-xl font-bold text-heading">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-body-text">
                    {benefit.description}
                  </p>

                </InteractiveCard>

              </StaggerItem>
            );
          })}

        </Stagger>

        {/* Connected Web Platform Banner */}

        <Reveal className="mt-14 sm:mt-20">

          <div className="relative isolate overflow-hidden rounded-[32px] bg-linear-to-br from-[#064E3B] via-[#047857] to-[#0F766E] p-6 text-white sm:p-10 lg:p-12">

            {/* Decorative Background */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-white/20"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl"
            />

            <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">

              {/* Platform Illustration */}

              <div
                aria-hidden="true"
                className="relative flex min-h-52 items-center justify-center gap-3 sm:gap-6"
              >

                <Floating distance={6}>

                  <div className="flex h-32 w-20 items-center justify-center rounded-2xl border border-white/25 bg-white/10 sm:h-40 sm:w-24">

                    <Smartphone
                      size={48}
                      strokeWidth={1.5}
                      className="text-[#F4D58D]"
                    />

                  </div>

                </Floating>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10">

                  <Layers
                    size={22}
                    className="text-white"
                  />

                </div>

                <Floating distance={7} delay={0.4}>

                  <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-white/25 bg-white/10 sm:h-36 sm:w-36">

                    <Monitor
                      size={60}
                      strokeWidth={1.5}
                      className="text-white"
                    />

                  </div>

                </Floating>

              </div>

              {/* Banner Content */}

              <div>

                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-emerald-50">
                  ONE CONNECTED ECOSYSTEM
                </span>

                <h2 className="mt-6 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Mobile Convenience.
                  <span className="mt-2 block text-[#F4D58D]">
                    Centralized Web Administration.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-base leading-8 text-emerald-50">
                  The New Life Mobile Application and
                  Web Admin Panel form a connected
                  financial management ecosystem
                  designed to support multiple groups
                  and their financial activities.
                </p>

                <div className="mt-7">

                  <Button
                    href="/web-admin"
                    variant="accent"
                    size="lg"
                    rightIcon={
                      <ArrowRight
                        size={19}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore Web Admin Panel
                  </Button>

                </div>

              </div>

            </div>

          </div>

        </Reveal>

      </Container>

    </section>
  );
}
