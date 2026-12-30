import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import {
  Container,
  Badge,
  Button,
} from "@/components/ui";

import { Reveal } from "@/components/animations";

import {
  Breadcrumb,
  type BreadcrumbItem,
} from "./breadcrumb";

import { cn } from "@/lib/utils";

interface HeroAction {
  label: string;
  href: string;
}

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  highlightedTitle?: string;
  description: string;
  icon?: ReactNode;
  illustration?: ReactNode;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  align?: "center" | "left";
  className?: string;
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  highlightedTitle,
  description,
  icon,
  illustration,
  primaryAction,
  secondaryAction,
  align = "center",
  className,
}: PageHeroProps) {

  const isCentered = align === "center" && !illustration;

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b border-border",
        "bg-background pb-16 pt-8 sm:pb-24 lg:pb-28",
        className
      )}
    >

      {/* Decorative background */}

      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-30"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-3xl"
      />

      <Container>

        <Breadcrumb items={breadcrumbs} />

        <div
          className={cn(
            "mt-12 grid min-w-0 items-center gap-12 sm:mt-16",
            illustration
              ? "lg:grid-cols-[1.1fr_0.9fr]"
              : "grid-cols-1"
          )}
        >

          {/* Hero content */}

          <Reveal>
            <div
              className={cn(
                "min-w-0",
                isCentered
                  ? "mx-auto max-w-5xl text-center"
                  : "max-w-3xl text-left"
              )}
            >

              {icon && (
                <div
                  aria-hidden="true"
                  className={cn(
                    "mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/15 bg-primary-soft text-primary sm:h-20 sm:w-20",
                    isCentered && "mx-auto"
                  )}
                >
                  {icon}
                </div>
              )}

              <Badge>{eyebrow}</Badge>

              <h1 className="mt-6 font-heading text-4xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">

                {title}

                {highlightedTitle && (
                  <span className="gradient-text mt-2 block">
                    {highlightedTitle}
                  </span>
                )}

              </h1>

              <p
                className={cn(
                  "mt-6 max-w-3xl text-base leading-8 text-body-text sm:text-lg",
                  isCentered && "mx-auto"
                )}
              >
                {description}
              </p>

              {(primaryAction || secondaryAction) && (
                <div
                  className={cn(
                    "mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap",
                    isCentered
                      ? "justify-center"
                      : "justify-start"
                  )}
                >

                  {primaryAction && (
                    <Button
                      href={primaryAction.href}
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
                  )}

                  {secondaryAction && (
                    <Button
                      href={secondaryAction.href}
                      variant="secondary"
                      size="lg"
                    >
                      {secondaryAction.label}
                    </Button>
                  )}

                </div>
              )}

            </div>
          </Reveal>

          {/* Optional illustration */}

          {illustration && (
            <Reveal direction="left" className="min-w-0">
              {illustration}
            </Reveal>
          )}

        </div>

      </Container>

    </section>
  );
}