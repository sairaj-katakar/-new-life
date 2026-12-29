
"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

// Prevent hydration mismatch
const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  const buttonClasses = `
    relative inline-flex h-11 w-11
    shrink-0 items-center justify-center
    overflow-hidden rounded-xl
    border border-border
    bg-surface text-heading
    transition-colors duration-300
    hover:border-primary
    hover:bg-primary-soft
    hover:text-primary
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-ring
  `;

  // Maintain the same button dimensions
  // before the component is hydrated.
  if (!mounted || !resolvedTheme) {
    return (
      <button
        type="button"
        className={buttonClasses}
        aria-label="Loading theme preference"
        disabled
      >
        <span
          className="h-5 w-5 rounded-full bg-border"
          aria-hidden="true"
        />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      className={buttonClasses}
      aria-label={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      title={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      whileHover={
        shouldReduceMotion ? undefined : { scale: 1.06 }
      }
      whileTap={
        shouldReduceMotion ? undefined : { scale: 0.92 }
      }
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25,
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          className="flex items-center justify-center"
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  rotate: -90,
                  scale: 0.5,
                }
          }
          animate={{
            opacity: 1,
            rotate: 0,
            scale: 1,
          }}
          exit={
            shouldReduceMotion
              ? { opacity: 1 }
              : {
                  opacity: 0,
                  rotate: 90,
                  scale: 0.5,
                }
          }
          transition={{
            duration: shouldReduceMotion ? 0 : 0.2,
            ease: "easeInOut",
          }}
        >
          {isDark ? (
            <Sun
              size={21}
              strokeWidth={1.8}
              className="text-accent"
              aria-hidden="true"
            />
          ) : (
            <Moon
              size={21}
              strokeWidth={1.8}
              className="text-primary"
              aria-hidden="true"
            />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
