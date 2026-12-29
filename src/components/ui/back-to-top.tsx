
"use client";

import { ArrowUp } from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { cn } from "@/lib/utils";

interface BackToTopProps {
  className?: string;
}

export function BackToTop({
  className,
}: BackToTopProps) {
  const reduceMotion = useReducedMotion();

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <motion.button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -4,
              scale: 1.05,
            }
      }
      whileTap={
        reduceMotion
          ? undefined
          : { scale: 0.95 }
      }
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 22,
      }}
      className={cn(
        "group inline-flex h-12 w-12",
        "shrink-0 items-center justify-center",
        "rounded-xl border border-border",
        "bg-surface text-primary",
        "transition-colors duration-300",
        "hover:border-primary hover:bg-primary",
        "hover:text-primary-foreground",
        "focus-visible:outline-2",
        "focus-visible:outline-offset-4",
        "focus-visible:outline-ring",
        className
      )}
    >
      <ArrowUp
        size={22}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </motion.button>
  );
}
