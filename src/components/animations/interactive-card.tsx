
"use client";

import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";

import type {
  ReactNode,
  PointerEvent,
} from "react";

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  spotlight?: boolean;
}

export function InteractiveCard({
  children,
  className = "",
  spotlight = true,
}: InteractiveCardProps) {
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const background = useMotionTemplate`
    radial-gradient(
      300px circle at ${mouseX}px ${mouseY}px,
      var(--hero-glow),
      transparent 80%
    )
  `;

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (reduceMotion || event.pointerType !== "mouse") {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      whileHover={
        reduceMotion ? undefined : { y: -5 }
      }
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25,
      }}
      className={`
        group relative h-full overflow-hidden
        rounded-card border border-border
        bg-surface shadow-card
        transition-colors duration-300
        hover:border-primary
        ${className}
      `}
    >
      {spotlight && !reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            opacity-0 transition-opacity duration-300
            group-hover:opacity-100
          "
          style={{ background }}
        />
      )}

      <div className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  );
}
