
"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

import type {
  ReactNode,
  PointerEvent,
} from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.2,
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 180,
    damping: 18,
    mass: 0.5,
  });

  const springY = useSpring(y, {
    stiffness: 180,
    damping: 18,
    mass: 0.5,
  });

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (reduceMotion || event.pointerType !== "mouse") {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set((event.clientX - centerX) * strength);
    y.set((event.clientY - centerY) * strength);
  }

  function resetPosition() {
    x.set(0);
    y.set(0);
  }

  return (
    <div
      className={`inline-flex ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onPointerCancel={resetPosition}
    >
      <motion.div
        className="inline-flex"
        style={{
          x: reduceMotion ? 0 : springX,
          y: reduceMotion ? 0 : springY,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
