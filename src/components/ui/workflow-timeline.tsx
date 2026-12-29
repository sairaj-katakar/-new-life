
"use client";

import { useId, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import { workflowSteps } from "@/data/workflow";
import { cn } from "@/lib/utils";

interface WorkflowTimelineProps {
  className?: string;
}

export function WorkflowTimeline({
  className,
}: WorkflowTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const contentId = useId();

  const activeStep = workflowSteps[activeIndex];

  const ActiveIcon = activeStep.icon;

  const progress =
    ((activeIndex + 1) / workflowSteps.length) * 100;

  const previousStep = () => {
    setActiveIndex((current) =>
      Math.max(0, current - 1)
    );
  };

  const nextStep = () => {
    setActiveIndex((current) =>
      Math.min(workflowSteps.length - 1, current + 1)
    );
  };

  return (
    <div className={cn("min-w-0", className)}>

      {/* Interactive Workflow Navigation */}

      <div className="relative">

        {/* Desktop Connecting Line */}

        <div
          aria-hidden="true"
          className="
            absolute left-[12.5%] right-[12.5%]
            top-10 hidden h-[2px]
            overflow-hidden rounded-full
            bg-border lg:block
          "
        >
          <motion.div
            initial={false}
            animate={{
              width: `${
                (activeIndex /
                  (workflowSteps.length - 1)) *
                100
              }%`,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.45,
              ease: "easeInOut",
            }}
            className="h-full rounded-full bg-primary"
          />
        </div>

        {/* Mobile Connecting Line */}

        <div
          aria-hidden="true"
          className="
            absolute bottom-10 left-8 top-10
            w-[2px] bg-border lg:hidden
          "
        />

        <div
          role="group"
          aria-label="Explore financial management workflow"
          className="
            relative grid gap-4
            lg:grid-cols-4 lg:gap-6
          "
        >

          {workflowSteps.map((step, index) => {
            const Icon = step.icon;

            const isActive = activeIndex === index;

            const isPrevious = index < activeIndex;

            return (
              <button
                key={step.id}
                type="button"
                aria-pressed={isActive}
                aria-controls={contentId}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "group relative flex items-center",
                  "gap-4 rounded-2xl p-2 text-left",
                  "transition-colors duration-300",
                  "focus-visible:outline-2",
                  "focus-visible:outline-offset-4",
                  "focus-visible:outline-ring",
                  "lg:flex-col lg:gap-4 lg:text-center",
                  "hover:bg-primary-soft"
                )}
              >

                {/* Workflow Icon */}

                <motion.span
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { scale: 1.08 }
                  }
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.95 }
                  }
                  className={cn(
                    "relative z-10 flex h-12 w-12",
                    "shrink-0 items-center justify-center",
                    "rounded-2xl border-2",
                    "transition-colors duration-300",
                    "lg:h-16 lg:w-16",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-lg"
                      : isPrevious
                        ? "border-primary bg-primary-soft text-primary"
                        : "border-border bg-surface text-primary"
                  )}
                >

                  <Icon
                    size={26}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                  {/* Step Number */}

                  <span
                    className={cn(
                      "absolute -right-2 -top-2",
                      "flex h-6 w-6 items-center",
                      "justify-center rounded-full",
                      "border-2 border-background",
                      "text-[10px] font-bold",
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "bg-surface-secondary text-heading"
                    )}
                  >
                    {step.number}
                  </span>

                </motion.span>

                {/* Workflow Title */}

                <span className="min-w-0">

                  <span
                    className="
                      block text-[10px] font-bold
                      uppercase tracking-widest
                      text-primary
                    "
                  >
                    Stage {step.number}
                  </span>

                  <span
                    className={cn(
                      "mt-1 block font-heading",
                      "text-sm font-bold sm:text-base",
                      isActive
                        ? "text-primary"
                        : "text-heading"
                    )}
                  >
                    {step.shortTitle}
                  </span>

                </span>

                {/* Active Indicator */}

                <span
                  aria-hidden="true"
                  className={cn(
                    "ml-auto h-2 w-2 rounded-full",
                    "transition-colors lg:ml-0",
                    isActive
                      ? "bg-primary"
                      : "bg-transparent"
                  )}
                />

              </button>
            );
          })}

        </div>

      </div>

      {/* Workflow Progress */}

      <div className="mt-8">

        <div className="mb-3 flex items-center justify-between">

          <span className="text-xs font-semibold text-body-text">
            Workflow Exploration
          </span>

          <span className="text-xs font-bold text-primary">
            {activeIndex + 1} of {workflowSteps.length} stages
          </span>

        </div>

        <div
          aria-hidden="true"
          className="
            h-1.5 overflow-hidden
            rounded-full bg-border
          "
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

      {/* Dynamic Workflow Information */}

      <div
        id={contentId}
        aria-live="polite"
        className="
          relative mt-8 overflow-hidden
          rounded-3xl border border-border
          bg-surface p-5 shadow-card
          sm:p-8 lg:p-10
        "
      >

        {/* Decorative Background */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-20 -top-20
            h-72 w-72 rounded-full
            bg-primary/10 blur-3xl
          "
        />

        <AnimatePresence mode="wait" initial={false}>

          <motion.div
            key={activeStep.id}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 12 }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -8 }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease: "easeOut",
            }}
            className="
              relative grid items-center
              gap-8 lg:grid-cols-[1fr_0.9fr]
              lg:gap-12
            "
          >

            {/* Stage Information */}

            <div>

              <div className="flex items-center gap-4">

                <div
                  className="
                    flex h-14 w-14 shrink-0
                    items-center justify-center
                    rounded-2xl bg-primary
                    text-primary-foreground
                    sm:h-16 sm:w-16
                  "
                >
                  <ActiveIcon
                    size={30}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <div>

                  <p
                    className="
                      text-xs font-bold uppercase
                      tracking-widest text-primary
                    "
                  >
                    Stage {activeStep.number}
                  </p>

                  <p className="mt-1 text-sm text-body-text">
                    New Life Workflow
                  </p>

                </div>

              </div>

              <h3
                className="
                  mt-6 font-heading text-2xl
                  font-extrabold leading-tight
                  text-heading sm:text-3xl
                "
              >
                {activeStep.title}
              </h3>

              <p
                className="
                  mt-4 text-sm leading-8
                  text-body-text sm:text-base
                "
              >
                {activeStep.description}
              </p>

              <div
                className="
                  mt-6 inline-flex items-center
                  gap-2 rounded-full border
                  border-border bg-primary-soft
                  px-4 py-2 text-xs
                  font-semibold text-primary
                "
              >
                <Layers
                  size={16}
                  aria-hidden="true"
                />

                Centralized Financial Ecosystem
              </div>

            </div>

            {/* Stage Capabilities */}

            <div
              className="
                rounded-2xl border border-border
                bg-surface-secondary p-5 sm:p-6
              "
            >

              <h4
                className="
                  font-heading text-lg
                  font-bold text-heading
                "
              >
                Key Capabilities
              </h4>

              <div className="mt-5 space-y-3">

                {activeStep.capabilities.map(
                  (capability, index) => (
                    <motion.div
                      key={capability}
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, x: 10 }
                      }
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.3,
                        delay: reduceMotion ? 0 : index * 0.08,
                      }}
                      className="
                        flex items-center gap-3
                        rounded-xl border
                        border-border bg-surface
                        p-4 transition-colors
                        hover:border-primary
                      "
                    >

                      <CheckCircle2
                        size={20}
                        strokeWidth={1.8}
                        className="shrink-0 text-primary"
                        aria-hidden="true"
                      />

                      <span
                        className="
                          text-sm font-semibold
                          leading-relaxed text-heading
                        "
                      >
                        {capability}
                      </span>

                    </motion.div>
                  )
                )}

              </div>

            </div>

          </motion.div>

        </AnimatePresence>

        {/* Previous and Next Navigation */}

        <div
          className="
            relative mt-8 flex items-center
            justify-between gap-3
            border-t border-border pt-6
          "
        >

          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={previousStep}
            className="
              inline-flex min-h-11 items-center
              justify-center gap-2 rounded-xl
              border border-border bg-surface
              px-4 py-3 text-sm font-semibold
              text-heading transition-colors
              hover:border-primary hover:text-primary
              disabled:cursor-not-allowed
              disabled:opacity-40
              focus-visible:outline-2
              focus-visible:outline-ring
            "
          >

            <ArrowLeft
              size={17}
              aria-hidden="true"
            />

            Previous

          </button>

          <span
            className="
              hidden text-xs font-medium
              tabular-nums text-body-text
              sm:block
            "
          >
            {activeStep.number}
            {" / "}
            {String(workflowSteps.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            disabled={
              activeIndex === workflowSteps.length - 1
            }
            onClick={nextStep}
            className="
              inline-flex min-h-11 items-center
              justify-center gap-2 rounded-xl
              bg-primary px-4 py-3
              text-sm font-semibold
              text-primary-foreground
              transition-colors
              hover:bg-primary-hover
              disabled:cursor-not-allowed
              disabled:opacity-40
              focus-visible:outline-2
              focus-visible:outline-ring
            "
          >

            Next Stage

            <ArrowRight
              size={17}
              aria-hidden="true"
            />

          </button>

        </div>

      </div>

      <p
        className="
          mt-5 text-center text-xs
          leading-relaxed text-body-text
        "
      >
        Conceptual overview of New Life&apos;s financial
        management capabilities.
      </p>

    </div>
  );
}
