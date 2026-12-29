
"use client";

import { useState, useId } from "react";
import Image from "next/image";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Smartphone,
  Layers,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import { adminModules } from "@/data/web-admin";
import { cn } from "@/lib/utils";

interface MobileShowcaseProps {
  className?: string;
}

export function MobileShowcase({
  className,
}: MobileShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const contentId = useId();

  const activeModule = adminModules[activeIndex];

  const ActiveIcon = activeModule.icon;

  const nextModule = () => {
    setActiveIndex(
      (current) => (current + 1) % adminModules.length
    );
  };

  const previousModule = () => {
    setActiveIndex(
      (current) =>
        (current - 1 + adminModules.length) %
        adminModules.length
    );
  };

  return (
    <figure
      className={cn(
        "relative mx-auto w-full max-w-[380px]",
        className
      )}
    >

      {/* Decorative Smartphone Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-8 rounded-full
          bg-primary/20 blur-3xl
        "
      />

      {/* Smartphone Outer Frame */}

      <div
        className="
          relative mx-auto w-full
          max-w-[330px] rounded-[42px]
          border-[7px] border-[#102B25]
          bg-surface shadow-2xl
          dark:border-[#365348]
        "
      >

        {/* Smartphone Side Buttons */}

        <div
          aria-hidden="true"
          className="
            absolute -left-[10px] top-24
            h-10 w-[3px] rounded-l-md
            bg-[#102B25] dark:bg-[#365348]
          "
        />

        <div
          aria-hidden="true"
          className="
            absolute -right-[10px] top-32
            h-14 w-[3px] rounded-r-md
            bg-[#102B25] dark:bg-[#365348]
          "
        />

        {/* Smartphone Screen */}

        <div className="overflow-hidden rounded-[34px]">

          {/* Mobile Header */}

          <div
            className="
              relative isolate overflow-hidden
              bg-linear-to-br
              from-[#064E3B] to-[#047857]
              px-5 pb-6 pt-9 text-white
            "
          >

            {/* Camera Notch */}

            <div
              aria-hidden="true"
              className="
                absolute left-1/2 top-2
                h-4 w-20 -translate-x-1/2
                rounded-full bg-[#102B25]
              "
            />

            {/* Header Decoration */}

            <div
              aria-hidden="true"
              className="
                absolute -right-12 -top-12
                -z-10 h-48 w-48
                rounded-full border
                border-white/15
              "
            />

            {/* Official Logo */}

            <div className="flex items-center justify-between">

              <div
                className="
                  relative h-10 w-28
                  rounded-lg bg-white
                "
              >
                <Image
                  src="/images/brand/logo.png"
                  alt="New Life"
                  fill
                  unoptimized
                  sizes="112px"
                  className="object-contain p-1.5"
                />
              </div>

              <Smartphone
                size={22}
                strokeWidth={1.8}
                aria-hidden="true"
              />

            </div>

            <p className="mt-5 text-xs text-emerald-100">
              Group Financial Management
            </p>

            <p
              className="
                mt-2 font-heading
                text-xl font-bold text-white
              "
            >
              Your Group Platform
            </p>

            <div
              className="
                mt-4 flex w-fit items-center
                gap-2 rounded-full
                border border-white/20
                bg-white/10 px-3 py-1.5
                text-[10px] font-medium
                text-white
              "
            >
              <Layers
                size={13}
                aria-hidden="true"
              />

              Interactive Preview
            </div>

          </div>

          {/* Mobile Financial Modules */}

          <div className="bg-surface p-4">

            <div className="flex items-center justify-between">

              <p className="text-sm font-bold text-heading">
                Financial Modules
              </p>

              <span className="text-[10px] text-body-text">
                {adminModules.length} Modules
              </span>

            </div>

            <div
              role="group"
              aria-label="Explore mobile financial modules"
              className="mt-4 grid grid-cols-4 gap-2"
            >

              {adminModules.map((module, index) => {
                const Icon = module.icon;

                const isActive = activeIndex === index;

                return (
                  <button
                    key={module.id}
                    type="button"
                    aria-label={module.title}
                    aria-pressed={isActive}
                    aria-controls={contentId}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "flex min-h-16 min-w-0",
                      "flex-col items-center",
                      "justify-center gap-2",
                      "rounded-xl border px-1 py-2",
                      "text-center",
                      "transition-colors duration-300",
                      "focus-visible:outline-2",
                      "focus-visible:outline-offset-2",
                      "focus-visible:outline-ring",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-surface-secondary text-heading hover:border-primary hover:text-primary"
                    )}
                  >

                    <Icon
                      size={20}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />

                    <span
                      className="
                        w-full break-words
                        text-[9px] font-medium
                        leading-tight
                      "
                    >
                      {module.shortTitle}
                    </span>

                  </button>
                );
              })}

            </div>

            {/* Dynamic Mobile Screen */}

            <div
              id={contentId}
              aria-live="polite"
              className="
                mt-5 min-h-[280px]
                overflow-hidden
              "
            >

              <AnimatePresence
                mode="wait"
                initial={false}
              >

                <motion.div
                  key={activeModule.id}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, x: 15 }
                  }
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  exit={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: -15 }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : 0.22,
                    ease: "easeOut",
                  }}
                >

                  {/* Selected Module */}

                  <div
                    className="
                      rounded-2xl border
                      border-border
                      bg-primary-soft p-4
                    "
                  >

                    <div className="flex items-center gap-3">

                      <div
                        className="
                          flex h-10 w-10 shrink-0
                          items-center justify-center
                          rounded-xl bg-primary
                          text-primary-foreground
                        "
                      >
                        <ActiveIcon
                          size={21}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>

                      <h3
                        className="
                          text-sm font-bold
                          leading-snug text-heading
                        "
                      >
                        {activeModule.title}
                      </h3>

                    </div>

                    <p
                      className="
                        mt-3 text-[11px]
                        leading-relaxed
                        text-body-text
                      "
                    >
                      {activeModule.description}
                    </p>

                  </div>

                  {/* Module Capabilities */}

                  <p
                    className="
                      mb-3 mt-5 text-xs
                      font-bold text-heading
                    "
                  >
                    Module Capabilities
                  </p>

                  <div className="space-y-2">

                    {activeModule.capabilities.map(
                      (capability, index) => (
                        <motion.div
                          key={capability.title}
                          initial={
                            reduceMotion
                              ? false
                              : { opacity: 0, y: 6 }
                          }
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.25,
                            delay: reduceMotion ? 0 : index * 0.06,
                          }}
                          className="
                            flex items-center gap-3
                            rounded-xl border
                            border-border
                            bg-surface-secondary p-3
                          "
                        >

                          <CheckCircle2
                            size={17}
                            className="shrink-0 text-primary"
                            aria-hidden="true"
                          />

                          <span
                            className="
                              text-[11px]
                              font-semibold
                              text-heading
                            "
                          >
                            {capability.title}
                          </span>

                        </motion.div>
                      )
                    )}

                  </div>

                </motion.div>

              </AnimatePresence>

            </div>

          </div>

          {/* Smartphone Bottom Navigation */}

          <div
            className="
              border-t border-border
              bg-surface-secondary
              px-4 pb-3 pt-3
            "
          >

            <div className="flex items-center justify-between">

              <button
                type="button"
                onClick={previousModule}
                aria-label="Previous financial module"
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-xl border border-border
                  bg-surface text-primary
                  transition-colors
                  hover:border-primary
                  hover:bg-primary-soft
                  focus-visible:outline-2
                  focus-visible:outline-ring
                "
              >
                <ArrowLeft
                  size={19}
                  aria-hidden="true"
                />
              </button>

              <span
                className="
                  text-xs font-semibold
                  tabular-nums text-body-text
                "
              >
                {String(activeIndex + 1).padStart(2, "0")}
                {" / "}
                {String(adminModules.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={nextModule}
                aria-label="Next financial module"
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-xl bg-primary
                  text-primary-foreground
                  transition-colors
                  hover:bg-primary-hover
                  focus-visible:outline-2
                  focus-visible:outline-ring
                "
              >
                <ArrowRight
                  size={19}
                  aria-hidden="true"
                />
              </button>

            </div>

            {/* Smartphone Home Indicator */}

            <div
              aria-hidden="true"
              className="
                mx-auto mt-4 h-1
                w-20 rounded-full
                bg-heading/70
              "
            />

          </div>

        </div>

      </div>

      {/* Preview Description */}

      <figcaption
        className="
          relative mt-5 text-center
          text-xs leading-relaxed
          text-body-text
        "
      >
        Illustrative New Life Mobile Application.
        Select a module to explore its capabilities.
      </figcaption>

    </figure>
  );
}
