
"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Users,
  Network,
  Layers,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { cn } from "@/lib/utils";

const groups = Array.from({ length: 8 }, (_, index) => {
  const angle = (index * Math.PI) / 4 - Math.PI / 2;

  return {
    id: index + 1,
    label: `Group ${String(index + 1).padStart(2, "0")}`,
    x: 50 + 36 * Math.cos(angle),
    y: 50 + 36 * Math.sin(angle),
  };
});

interface GroupNetworkProps {
  className?: string;
}

export function GroupNetwork({
  className,
}: GroupNetworkProps) {
  const [activeGroup, setActiveGroup] =
    useState<number | null>(null);

  const [hoveredGroup, setHoveredGroup] =
    useState<number | null>(null);

  const reduceMotion = useReducedMotion();

  const highlightedGroup = hoveredGroup ?? activeGroup;

  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-3xl",
        "border border-border bg-surface",
        "p-4 sm:p-6 lg:p-8",
        className
      )}
    >
      {/* Visualization Header */}

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">

          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-primary-soft
              text-primary
            "
          >
            <Network
              size={21}
              aria-hidden="true"
            />
          </div>

          <div>
            <p className="text-sm font-bold text-heading">
              Group Network
            </p>

            <p className="mt-1 text-xs text-body-text">
              Centralized management ecosystem
            </p>
          </div>

        </div>

        <span
          className="
            rounded-full border border-border
            bg-surface-secondary px-3 py-1.5
            text-[10px] font-semibold text-primary
          "
        >
          Concept
        </span>
      </div>

      {/* Main Network Visualization */}

      <div
        className="
          relative mx-auto mt-5
          aspect-square w-full max-w-[480px]
        "
      >

        {/* Background Glow */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-[22%] rounded-full
            bg-primary/10 blur-3xl
          "
        />

        {/* SVG Network Connections */}

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-0 h-full w-full
            overflow-visible
          "
        >

          {/* Circular Network Rings */}

          {[17, 27, 36].map((radius) => (
            <circle
              key={radius}
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="0.15"
              strokeDasharray="0.8 1.2"
              opacity="0.25"
            />
          ))}

          {/* Connections Between Groups */}

          {groups.map((group, index) => {
            const highlighted =
              highlightedGroup === group.id;

            return (
              <g key={group.id}>

                <motion.line
                  x1="50"
                  y1="50"
                  x2={group.x}
                  y2={group.y}
                  stroke="var(--primary)"
                  strokeLinecap="round"
                  strokeDasharray="1.2 1"
                  initial={
                    reduceMotion
                      ? false
                      : {
                          pathLength: 0,
                          opacity: 0,
                        }
                  }
                  whileInView={{
                    pathLength: 1,
                    opacity: highlighted ? 1 : 0.35,
                  }}
                  viewport={{ once: true }}
                  animate={{
                    strokeWidth: highlighted
                      ? 0.65
                      : 0.3,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.7,
                    delay: reduceMotion
                      ? 0
                      : index * 0.08,
                  }}
                />

                {/* Decorative Data Flow */}

                {!reduceMotion && (
                  <motion.circle
                    r="0.65"
                    fill="var(--primary)"
                    initial={{
                      cx: group.x,
                      cy: group.y,
                      opacity: 0,
                    }}
                    whileInView={{
                      cx: [group.x, 50],
                      cy: [group.y, 50],
                      opacity: [0, 1, 0],
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.8,
                      delay: index * 0.2,
                      ease: "linear",
                    }}
                  />
                )}

              </g>
            );
          })}

        </svg>

        {/* Central Platform Hub */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  scale: 0.85,
                  opacity: 0,
                }
          }
          whileInView={{
            scale: 1,
            opacity: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="
            absolute left-1/2 top-1/2
            z-20 flex aspect-square w-[29%]
            -translate-x-1/2 -translate-y-1/2
            flex-col items-center justify-center
            rounded-full border-2 border-primary/30
            bg-surface shadow-xl
          "
        >

          {/* Official Brand Logo */}

          <div
            className="
              relative h-[30%] w-[76%]
              rounded-lg bg-white
            "
          >
            <Image
              src="/images/brand/logo.png"
              alt="New Life"
              fill
              unoptimized
              sizes="120px"
              className="object-contain p-1"
            />
          </div>

          <span
            className="
              mt-2 text-center text-[8px]
              font-semibold text-primary
              sm:text-[10px]
            "
          >
            Central Platform
          </span>

          <Layers
            size={15}
            className="mt-2 hidden text-primary sm:block"
            aria-hidden="true"
          />

        </motion.div>

        {/* Interactive Group Nodes */}

        {groups.map((group, index) => {
          const highlighted =
            highlightedGroup === group.id;

          const selected =
            activeGroup === group.id;

          return (
            <div
              key={group.id}
              style={{
                left: `${group.x}%`,
                top: `${group.y}%`,
              }}
              className="
                absolute z-10
                -translate-x-1/2
                -translate-y-1/2
              "
            >
              <motion.button
                type="button"
                aria-label={`Explore illustrative ${group.label}`}
                aria-pressed={selected}
                onClick={() =>
                  setActiveGroup(
                    selected ? null : group.id
                  )
                }
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    setHoveredGroup(group.id);
                  }
                }}
                onPointerLeave={() =>
                  setHoveredGroup(null)
                }
                onFocus={() =>
                  setHoveredGroup(group.id)
                }
                onBlur={() =>
                  setHoveredGroup(null)
                }
                initial={
                  reduceMotion
                    ? false
                    : {
                        scale: 0.6,
                        opacity: 0,
                      }
                }
                whileInView={{
                  scale: 1,
                  opacity: 1,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { scale: 1.12 }
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.95 }
                }
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                  delay: reduceMotion
                    ? 0
                    : index * 0.06,
                }}
                className={cn(
                  "flex h-11 w-11 items-center",
                  "justify-center rounded-2xl",
                  "border shadow-sm",
                  "transition-colors duration-300",
                  "sm:h-16 sm:w-16",
                  "focus-visible:outline-2",
                  "focus-visible:outline-offset-4",
                  "focus-visible:outline-ring",
                  highlighted
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-primary"
                )}
              >
                <Users
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="h-5 w-5 sm:h-7 sm:w-7"
                />
              </motion.button>

              <span
                className="
                  pointer-events-none absolute
                  left-1/2 top-full mt-1
                  -translate-x-1/2
                  whitespace-nowrap text-[8px]
                  font-medium text-body-text
                  sm:mt-2 sm:text-[10px]
                "
              >
                {group.label}
              </span>
            </div>
          );
        })}

      </div>

      {/* Interactive Information Panel */}

      <div
        aria-live="polite"
        className="
          mt-5 flex min-h-[90px]
          items-center gap-3
          rounded-2xl border border-border
          bg-surface-secondary p-4
        "
      >
        <div
          className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl bg-primary-soft
            text-primary
          "
        >
          {activeGroup !== null ? (
            <Users size={22} aria-hidden="true" />
          ) : (
            <Network size={22} aria-hidden="true" />
          )}
        </div>

        <div>
          <p className="text-sm font-semibold text-heading">
            {activeGroup !== null
              ? `Group ${String(activeGroup).padStart(2, "0")} — Illustrative Connection`
              : "One Centralized Ecosystem"}
          </p>

          <p
            className="
              mt-1 text-xs leading-relaxed
              text-body-text
            "
          >
            {activeGroup !== null
              ? "This illustrates how an individual group connects to the central financial management platform."
              : "Select any group node to explore its conceptual connection with New Life."}
          </p>
        </div>
      </div>

      <figcaption
        className="
          mt-4 text-center text-[10px]
          leading-relaxed text-body-text
        "
      >
        Illustrative network representation.
        Nodes do not represent actual registered groups.
      </figcaption>

    </figure>
  );
}
