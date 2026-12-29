
"use client";

import { useEffect, useRef } from "react";

import {
  animate,
  useInView,
  useReducedMotion,
} from "motion/react";

interface CounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  decimals?: number;
}

export function Counter({
  value,
  duration = 1.8,
  prefix = "",
  suffix = "",
  className = "",
  decimals = 0,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const reduceMotion = useReducedMotion();

  const formatter = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  const finalValue = formatter.format(value);

  useEffect(() => {
    const element = ref.current;

    if (!element || !isInView) {
      return;
    }

    const numberFormatter =
      new Intl.NumberFormat("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });

    if (reduceMotion) {
      element.textContent =
        numberFormatter.format(value);

      return;
    }

    const controls = animate(0, value, {
      duration,
      ease: "easeOut",

      onUpdate(latest) {
        element.textContent =
          numberFormatter.format(latest);
      },
    });

    return () => controls.stop();
  }, [
    value,
    duration,
    decimals,
    isInView,
    reduceMotion,
  ]);

  return (
    <span
      className={`tabular-nums ${className}`}
      aria-label={`${prefix}${finalValue}${suffix}`}
    >
      <span aria-hidden="true">
        {prefix}
        <span ref={ref}>{finalValue}</span>
        {suffix}
      </span>
    </span>
  );
}
