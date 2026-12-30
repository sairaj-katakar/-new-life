import { ArrowRight, Layers } from "lucide-react";

import {
  Container,
  Button,
} from "@/components/ui";

import { Reveal } from "@/components/animations";

interface CTAAction {
  label: string;
  href: string;
}

interface PageCTAProps {
  title?: string;
  description?: string;
  primaryAction?: CTAAction;
  secondaryAction?: CTAAction;
}

export function PageCTA({
  title = "Discover the New Life Ecosystem.",
  description = "Explore centralized financial management through our connected web and mobile platforms.",
  primaryAction = {
    label: "Explore Features",
    href: "/features",
  },
  secondaryAction = {
    label: "How It Works",
    href: "/how-it-works",
  },
}: PageCTAProps) {

  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">

      <Container>

        <Reveal>

          <div className="relative isolate overflow-hidden rounded-[32px] bg-linear-to-br from-[#064E3B] via-[#047857] to-[#0F766E] px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">

            {/* Decorative elements */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-white/15"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl"
            />

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <Layers size={32} aria-hidden="true" />
            </div>

            <h2 className="mx-auto mt-6 max-w-4xl font-heading text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-emerald-50">
              {description}
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

              <Button
                href={primaryAction.href}
                variant="accent"
                size="lg"
                rightIcon={
                  <ArrowRight
                    size={19}
                    aria-hidden="true"
                  />
                }
              >
                {primaryAction.label}
              </Button>

              <Button
                href={secondaryAction.href}
                variant="secondary"
                size="lg"
                className="border-white/40 bg-white/10 text-white hover:border-white hover:bg-white/20 hover:text-white"
              >
                {secondaryAction.label}
              </Button>

            </div>

          </div>

        </Reveal>

      </Container>

    </section>
  );
}