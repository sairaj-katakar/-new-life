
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
} from "@/components/animations";

import {
  ArrowRight,
  Smartphone,
  Monitor,
} from "lucide-react";

import { adminBenefits } from "@/data/web-admin-page";

export function AdminBenefits() {
  return (
    <section className="section-padding bg-background">

      <Container>

        <SectionHeading
          eyebrow="WHY WEB ADMIN"
          title="Designed for Centralized Financial Management."
          description="Discover how New Life brings essential administration and financial management capabilities into one organized web experience."
        />

        {/* Benefits Grid */}

        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {adminBenefits.map((benefit) => {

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

        {/* Connected Mobile Platform Banner */}

        <Reveal className="mt-14 sm:mt-20">

          <div className="relative isolate overflow-hidden rounded-[32px] bg-linear-to-br from-[#064E3B] via-[#047857] to-[#0F766E] p-6 text-white sm:p-10 lg:p-12">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-white/20"
            />

            <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">

              <div>

                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-emerald-50">
                  CONNECTED EXPERIENCE
                </span>

                <h2 className="mt-6 font-heading text-3xl font-extrabold text-white sm:text-4xl">
                  Beyond the Web.
                  <span className="mt-2 block text-[#F4D58D]">
                    Connected on Mobile.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-base leading-8 text-emerald-50">
                  New Life combines centralized web
                  administration with a mobile application
                  designed to support group financial
                  management on the go.
                </p>

                <div className="mt-7">

                  <Button
                    href="/mobile-app"
                    variant="accent"
                    size="lg"
                    rightIcon={
                      <ArrowRight
                        size={19}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore Mobile Application
                  </Button>

                </div>

              </div>

              {/* Connected Platform Illustration */}

              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-3 sm:gap-6"
              >

                <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-white/25 bg-white/10 sm:h-36 sm:w-36">

                  <Monitor
                    size={60}
                    strokeWidth={1.5}
                    className="text-white"
                  />

                </div>

                <div className="h-px w-8 border-t-2 border-dashed border-white/60 sm:w-14" />

                <div className="flex h-28 w-20 items-center justify-center rounded-2xl border border-white/25 bg-white/10 sm:h-36 sm:w-24">

                  <Smartphone
                    size={48}
                    strokeWidth={1.5}
                    className="text-[#F4D58D]"
                  />

                </div>

              </div>

            </div>

          </div>

        </Reveal>

      </Container>

    </section>
  );
}
