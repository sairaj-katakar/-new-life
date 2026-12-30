
"use client";

import { useState } from "react";

import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Container,
  SectionHeading,
  Badge,
} from "@/components/ui";

import { benefitCategories } from "@/data/benefits-page";

import { cn } from "@/lib/utils";

export function BenefitsExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const activeCategory = benefitCategories[activeIndex];

  const ActiveIcon = activeCategory.icon;

  return (
    <section
      id="benefits-explorer"
      className="section-padding scroll-mt-28 border-y border-border bg-surface-secondary"
    >
      <Container>

        <SectionHeading
          eyebrow="EXPLORE THE ADVANTAGES"
          title="Designed Around Your Management Needs."
          description="Explore the advantages of New Life across group administration, financial management, documentation and community activities."
        />

        <div className="grid items-start gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">

          {/* Category Navigation */}

          <div
            role="group"
            aria-label="Benefit categories"
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
          >
            {benefitCategories.map((category, index) => {
              const Icon = category.icon;

              const isActive = activeIndex === index;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="benefit-details"
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group flex min-w-0 items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-card"
                      : "border-border bg-surface text-heading hover:border-primary/40 hover:bg-primary-soft"
                  )}
                >

                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
                      isActive
                        ? "bg-primary-foreground/15"
                        : "bg-primary-soft text-primary"
                    )}
                  >
                    <Icon
                      size={24}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  <span className="min-w-0 flex-1 text-sm font-bold leading-6 sm:text-base">
                    {category.label}
                  </span>

                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className={cn(
                      "shrink-0 transition-transform duration-300",
                      isActive
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-1 opacity-50 group-hover:translate-x-0"
                    )}
                  />

                </button>
              );
            })}
          </div>

          {/* Active Category Content */}

          <div
            id="benefit-details"
            className="min-w-0 overflow-hidden rounded-[32px] border border-border bg-surface shadow-card"
          >
            <AnimatePresence mode="wait" initial={false}>

              <motion.div
                key={activeCategory.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : -12,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.25,
                }}
                className="p-5 sm:p-8 lg:p-10"
              >

                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">

                    <ActiveIcon
                      size={32}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                  </div>

                  <Badge variant="outline">
                    NEW LIFE ADVANTAGE
                  </Badge>

                </div>

                <h3 className="mt-6 font-heading text-2xl font-extrabold leading-tight text-heading sm:text-3xl">
                  {activeCategory.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-body-text sm:text-base">
                  {activeCategory.description}
                </p>

                <div className="mt-7 border-t border-border pt-6">

                  <h4 className="mb-4 text-sm font-bold text-heading">
                    Key Advantages
                  </h4>

                  <ul className="space-y-3">

                    {activeCategory.capabilities.map(
                      (capability) => (
                        <li
                          key={capability.title}
                          className="flex items-start gap-3 rounded-xl border border-border bg-background p-4"
                        >

                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">

                            <CheckCircle2
                              size={19}
                              aria-hidden="true"
                            />

                          </div>

                          <div className="min-w-0 flex-1">

                            <h5 className="text-sm font-bold leading-6 text-heading">
                              {capability.title}
                            </h5>

                            <p className="mt-1 text-sm leading-6 text-body-text">
                              {capability.description}
                            </p>

                          </div>

                        </li>
                      )
                    )}

                  </ul>

                </div>

              </motion.div>

            </AnimatePresence>
          </div>

        </div>

      </Container>
    </section>
  );
}
