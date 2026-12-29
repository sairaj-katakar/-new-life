
"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Monitor,
  Layers,
  CheckCircle2,
  ArrowRight,
  LayoutDashboard,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import { adminModules } from "@/data/web-admin";
import { cn } from "@/lib/utils";

interface AdminShowcaseProps {
  className?: string;
}

export function AdminShowcase({
  className,
}: AdminShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const activeModule = adminModules[activeIndex];

  const ActiveIcon = activeModule.icon;

  return (
    <div className={cn("min-w-0", className)}>

      {/* Financial Module Selectors */}

      <div
        role="group"
        aria-label="Explore financial modules"
        className="
          mb-5 grid grid-cols-2
          gap-2 sm:grid-cols-4
        "
      >
        {adminModules.map((module, index) => {
          const Icon = module.icon;
          const isActive = activeIndex === index;

          return (
            <button
              key={module.id}
              type="button"
              aria-pressed={isActive}
              aria-controls="admin-module-content"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "flex min-h-12 items-center gap-2",
                "rounded-xl border px-3 py-3",
                "text-left text-xs font-semibold",
                "transition-colors duration-300",
                "focus-visible:outline-2",
                "focus-visible:outline-offset-2",
                "focus-visible:outline-ring",
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-body-text hover:border-primary hover:text-primary"
              )}
            >
              <Icon
                size={17}
                strokeWidth={1.8}
                className="shrink-0"
                aria-hidden="true"
              />

              <span>{module.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Dashboard Browser Window */}

      <figure
        className="
          overflow-hidden rounded-2xl
          border border-border bg-surface
          shadow-2xl
        "
      >

        {/* Browser Header */}

        <div
          className="
            flex items-center justify-between
            gap-3 border-b border-border
            bg-surface-secondary px-4 py-3
          "
        >
          <div
            aria-hidden="true"
            className="flex items-center gap-1.5"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>

          <div className="flex items-center gap-2">
            <Monitor
              size={14}
              className="text-primary"
              aria-hidden="true"
            />

            <span className="text-[10px] font-semibold text-body-text">
              New Life — Web Admin Panel
            </span>
          </div>

          <Layers
            size={16}
            className="text-primary"
            aria-hidden="true"
          />
        </div>

        <div className="flex min-h-[420px]">

          {/* Dashboard Sidebar */}

          <aside
            className="
              hidden w-[150px] shrink-0
              border-r border-border
              bg-surface-secondary p-3
              md:block
            "
          >
            <div
              className="
                relative mb-6 h-12 w-full
                rounded-lg bg-white
              "
            >
              <Image
                src="/images/brand/logo.png"
                alt="New Life"
                fill
                unoptimized
                sizes="130px"
                className="object-contain p-2"
              />
            </div>

            <div
              className="
                mb-4 flex items-center gap-2
                px-2 text-[10px] font-bold
                uppercase tracking-wider
                text-body-text
              "
            >
              <LayoutDashboard
                size={13}
                aria-hidden="true"
              />

              Administration
            </div>

            <div
              role="group"
              aria-label="Dashboard modules"
              className="space-y-1"
            >
              {adminModules.map((module, index) => {
                const Icon = module.icon;

                return (
                  <button
                    key={module.id}
                    type="button"
                    aria-pressed={activeIndex === index}
                    aria-controls="admin-module-content"
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "flex w-full items-center gap-2",
                      "rounded-lg px-2 py-3",
                      "text-left text-[11px] font-medium",
                      "transition-colors duration-300",
                      "focus-visible:outline-2",
                      "focus-visible:outline-ring",
                      activeIndex === index
                        ? "bg-primary-soft text-primary"
                        : "text-body-text hover:bg-surface hover:text-primary"
                    )}
                  >
                    <Icon
                      size={15}
                      className="shrink-0"
                      aria-hidden="true"
                    />

                    {module.shortTitle}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Dynamic Dashboard Content */}

          <div
            id="admin-module-content"
            aria-live="polite"
            className="
              min-w-0 flex-1
              bg-surface p-4 sm:p-6
            "
          >
            <div className="flex items-center justify-between gap-3">

              <span
                className="
                  text-[10px] font-bold
                  uppercase tracking-wider
                  text-primary
                "
              >
                Financial Administration
              </span>

              <span
                className="
                  rounded-full border border-border
                  bg-surface-secondary px-2.5 py-1
                  text-[9px] font-semibold
                  text-body-text
                "
              >
                Concept Preview
              </span>

            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeModule.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: -8 }
                }
                transition={{
                  duration: reduceMotion ? 0 : 0.25,
                  ease: "easeOut",
                }}
              >

                {/* Active Module Introduction */}

                <div
                  className="
                    mt-5 rounded-2xl
                    border border-border
                    bg-primary-soft p-4 sm:p-5
                  "
                >
                  <div
                    className="
                      flex h-12 w-12
                      items-center justify-center
                      rounded-xl bg-primary
                      text-primary-foreground
                    "
                  >
                    <ActiveIcon
                      size={25}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className="
                      mt-4 font-heading
                      text-lg font-bold
                      text-heading sm:text-xl
                    "
                  >
                    {activeModule.title}
                  </h3>

                  <p
                    className="
                      mt-2 text-xs
                      leading-relaxed
                      text-body-text sm:text-sm
                    "
                  >
                    {activeModule.description}
                  </p>
                </div>

                {/* Module Capabilities */}

                <div className="mt-5">

                  <h4 className="text-sm font-bold text-heading">
                    Module Capabilities
                  </h4>

                  <div className="mt-3 space-y-3">

                    {activeModule.capabilities.map(
                      (capability, index) => (
                        <motion.div
                          key={capability.title}
                          initial={
                            reduceMotion
                              ? false
                              : { opacity: 0, x: 8 }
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
                            flex items-start gap-3
                            rounded-xl border
                            border-border
                            bg-surface-secondary p-3
                            transition-colors
                            hover:border-primary
                          "
                        >
                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />

                          <div>
                            <p className="text-xs font-semibold text-heading">
                              {capability.title}
                            </p>

                            <p
                              className="
                                mt-1 text-[11px]
                                leading-relaxed
                                text-body-text
                              "
                            >
                              {capability.description}
                            </p>
                          </div>
                        </motion.div>
                      )
                    )}

                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>
        </div>

        <figcaption
          className="
            border-t border-border
            bg-surface-secondary px-4 py-3
            text-center text-[10px]
            leading-relaxed text-body-text
          "
        >
          Illustrative Web Admin Panel.
          This is not a live financial application.
        </figcaption>

      </figure>

      {/* Module Navigation */}

      <div
        className="
          mt-5 flex items-center
          justify-between gap-4
        "
      >
        <div className="flex items-center gap-1.5">

          {adminModules.map((module, index) => (
            <span
              key={module.id}
              aria-hidden="true"
              className={cn(
                "h-2 rounded-full",
                "transition-all duration-300",
                activeIndex === index
                  ? "w-6 bg-primary"
                  : "w-2 bg-border"
              )}
            />
          ))}

        </div>

        <button
          type="button"
          onClick={() =>
            setActiveIndex(
              (current) =>
                (current + 1) % adminModules.length
            )
          }
          className="
            inline-flex items-center gap-2
            rounded-lg px-2 py-2
            text-xs font-semibold text-primary
            transition-colors
            hover:bg-primary-soft
            focus-visible:outline-2
            focus-visible:outline-ring
          "
        >
          Next Module

          <ArrowRight
            size={16}
            aria-hidden="true"
          />
        </button>
      </div>

    </div>
  );
}
