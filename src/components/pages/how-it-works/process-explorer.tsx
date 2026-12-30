
"use client";

import { useState } from "react";

import {
  ArrowLeft,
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

import { processSteps } from "@/data/how-it-works-page";

import { cn } from "@/lib/utils";

export function ProcessExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const activeStep = processSteps[activeIndex];

  const ActiveIcon = activeStep.icon;

  const progress =
    ((activeIndex + 1) / processSteps.length) * 100;

  const isFirstStep = activeIndex === 0;

  const isLastStep =
    activeIndex === processSteps.length - 1;

  function previousStep() {
    setActiveIndex((current) =>
      Math.max(0, current - 1)
    );
  }

  function nextStep() {
    setActiveIndex((current) =>
      Math.min(processSteps.length - 1, current + 1)
    );
  }

  return (
    <section
      id="process-explorer"
      className="section-padding scroll-mt-28 bg-background"
    >
      <Container>

        <SectionHeading
          eyebrow="EXPLORE THE PROCESS"
          title="Four Connected Management Stages."
          description="Explore a conceptual workflow showing how New Life brings group administration and financial management capabilities together."
        />

        {/* Process Navigation */}

        <div
          role="group"
          aria-label="Explore workflow stages"
          className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5"
        >

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            const isActive = index === activeIndex;

            return (
              <button
                key={step.id}
                type="button"
                aria-pressed={isActive}
                aria-controls="process-details"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "group flex min-w-0 flex-col items-center gap-3 rounded-2xl border p-4 text-center transition-all duration-300 sm:p-6",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-card"
                    : "border-border bg-surface text-heading hover:border-primary/50 hover:bg-primary-soft"
                )}
              >

                <span
                  className={cn(
                    "text-xs font-bold uppercase tracking-widest",
                    isActive
                      ? "text-primary-foreground"
                      : "text-primary"
                  )}
                >
                  Stage {step.number}
                </span>

                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl sm:h-16 sm:w-16",
                    isActive
                      ? "bg-primary-foreground/15"
                      : "bg-primary-soft text-primary"
                  )}
                >

                  <Icon
                    size={28}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                </div>

                <span className="text-sm font-bold leading-6 sm:text-base">
                  {step.shortTitle}
                </span>

              </button>
            );
          })}

        </div>

        {/* Progress Indicator */}

        <div className="my-7">

          <div className="mb-3 flex items-center justify-between gap-3">

            <span className="text-sm font-medium text-body-text">
              Workflow explorer
            </span>

            <span className="text-sm font-bold text-primary">
              Stage {activeIndex + 1} of {processSteps.length}
            </span>

          </div>

          <div
            role="progressbar"
            aria-label="Selected workflow stage"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-2 overflow-hidden rounded-full bg-primary-soft"
          >

            <motion.div
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
              }}
              className="h-full rounded-full bg-primary"
            />

          </div>

        </div>

        {/* Active Process Content */}

        <div
          id="process-details"
          className="min-w-0 overflow-hidden rounded-[32px] border border-border bg-surface shadow-card"
        >

          <AnimatePresence mode="wait" initial={false}>

            <motion.div
              key={activeStep.id}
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
              className="grid min-w-0 lg:grid-cols-[0.85fr_1.15fr]"
            >

              {/* Process Illustration */}

              <div className="relative isolate flex min-h-72 flex-col items-center justify-center overflow-hidden bg-linear-to-br from-[#064E3B] via-[#047857] to-[#0F766E] p-8 text-center text-white lg:min-h-96">

                <div
                  aria-hidden="true"
                  className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full border border-white/20"
                />

                <div
                  aria-hidden="true"
                  className="absolute -bottom-24 -left-24 -z-10 h-72 w-72 rounded-full border border-white/15"
                />

                <span
                  aria-hidden="true"
                  className="absolute right-6 top-5 font-heading text-7xl font-extrabold text-white/10"
                >
                  {activeStep.number}
                </span>

                <motion.div
                  animate={
                    reduceMotion
                      ? { y: 0 }
                      : { y: [0, -8, 0] }
                  }
                  transition={{
                    duration: 4,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-28 w-28 items-center justify-center rounded-[32px] border border-white/25 bg-white/10 shadow-xl backdrop-blur-sm"
                >

                  <ActiveIcon
                    size={58}
                    strokeWidth={1.5}
                    className="text-[#F4D58D]"
                    aria-hidden="true"
                  />

                </motion.div>

                <p className="mt-7 text-xs font-bold tracking-widest text-emerald-100">
                  STAGE {activeStep.number}
                </p>

                <h3 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  {activeStep.title}
                </h3>

              </div>

              {/* Process Information */}

              <div className="min-w-0 p-5 sm:p-8 lg:p-10">

                <Badge>{activeStep.eyebrow}</Badge>

                <h3 className="mt-5 font-heading text-2xl font-extrabold leading-tight text-heading sm:text-3xl">
                  {activeStep.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-body-text sm:text-base">
                  {activeStep.description}
                </p>

                <ul className="mt-7 space-y-3">

                  {activeStep.capabilities.map(
                    (capability) => (

                      <li
                        key={capability.title}
                        className="flex items-start gap-3 rounded-xl border border-border bg-background p-4"
                      >

                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">

                          <CheckCircle2
                            size={18}
                            aria-hidden="true"
                          />

                        </div>

                        <div className="min-w-0 flex-1">

                          <h4 className="text-sm font-bold leading-6 text-heading">
                            {capability.title}
                          </h4>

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

          {/* Previous and Next Navigation */}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-secondary p-4 sm:px-8 sm:py-5">

            <button
              type="button"
              onClick={previousStep}
              disabled={isFirstStep}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-heading transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
            >

              <ArrowLeft
                size={18}
                aria-hidden="true"
              />

              Previous

            </button>

            <span
              aria-live="polite"
              className="text-xs font-medium text-body-text sm:text-sm"
            >
              {activeIndex + 1} / {processSteps.length}
            </span>

            <button
              type="button"
              onClick={nextStep}
              disabled={isLastStep}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
            >

              Next Step

              <ArrowRight
                size={18}
                aria-hidden="true"
              />

            </button>

          </div>

        </div>

        <p className="mt-5 text-center text-xs leading-6 text-body-text">
          This workflow is a conceptual overview of platform
          capabilities, not a mandatory transaction sequence.
        </p>

      </Container>
    </section>
  );
}
