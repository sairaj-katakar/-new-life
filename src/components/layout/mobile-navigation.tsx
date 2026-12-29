
"use client";

import { useEffect, useRef, useState } from "react";

import Link from "next/link";

import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Monitor,
  Smartphone,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import { navigationItems } from "@/constants/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  const [expandedItem, setExpandedItem] =
    useState<string | null>(null);

  const toggleRef = useRef<HTMLButtonElement>(null);

  const reduceMotion = useReducedMotion();

  function closeMenu() {
    setIsOpen(false);
    setExpandedItem(null);
  }

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        setExpandedItem(null);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1280px)"
    );

    function handleResize() {
      if (mediaQuery.matches) {
        setIsOpen(false);
        setExpandedItem(null);
      }
    }

    mediaQuery.addEventListener(
      "change",
      handleResize
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  return (
    <div className="xl:hidden">

      {/* Mobile menu toggle */}

      <button
        ref={toggleRef}
        type="button"
        aria-label={
          isOpen
            ? "Close navigation menu"
            : "Open navigation menu"
        }
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => {
          if (isOpen) {
            closeMenu();
          } else {
            setIsOpen(true);
          }
        }}
        className="
          inline-flex h-11 w-11
          items-center justify-center
          rounded-xl border border-border
          bg-surface text-heading
          transition-colors
          hover:bg-primary-soft
          hover:text-primary
        "
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? "close" : "menu"}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, rotate: -45 }
            }
            animate={{
              opacity: 1,
              rotate: 0,
            }}
            exit={{
              opacity: 0,
              rotate: reduceMotion ? 0 : 45,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.15,
            }}
          >
            {isOpen ? (
              <X size={23} aria-hidden="true" />
            ) : (
              <Menu size={23} aria-hidden="true" />
            )}
          </motion.span>
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background overlay */}

            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              onClick={closeMenu}
              className="
                fixed inset-x-0 bottom-0 top-[76px]
                z-30 bg-black/30 backdrop-blur-sm
              "
            />

            {/* Navigation panel */}

            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: -12 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -12,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              className="
                absolute inset-x-0 top-full z-40
                max-h-[calc(100dvh-76px)]
                overflow-y-auto overscroll-contain
                border-b border-border
                bg-surface shadow-xl
              "
            >
              <div className="site-container py-5">

                <p
                  className="
                    mb-4 px-3 text-[10px]
                    font-bold uppercase
                    tracking-widest text-primary
                  "
                >
                  Navigation
                </p>

                <div className="space-y-1">
                  {navigationItems.map((item) => {
                    const hasChildren =
                      Boolean(item.children?.length);

                    const expanded =
                      expandedItem === item.label;

                    if (hasChildren) {
                      return (
                        <div key={item.label}>
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-controls="mobile-platforms"
                            onClick={() =>
                              setExpandedItem(
                                expanded
                                  ? null
                                  : item.label
                              )
                            }
                            className="
                              flex w-full items-center
                              justify-between rounded-xl
                              px-4 py-3.5 text-left
                              text-sm font-semibold
                              text-heading
                              hover:bg-primary-soft
                              hover:text-primary
                            "
                          >
                            {item.label}

                            <ChevronDown
                              size={17}
                              aria-hidden="true"
                              className={cn(
                                "transition-transform",
                                "motion-reduce:transition-none",
                                expanded && "rotate-180"
                              )}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {expanded && (
                              <motion.div
                                id="mobile-platforms"
                                initial={
                                  reduceMotion
                                    ? false
                                    : {
                                        height: 0,
                                        opacity: 0,
                                      }
                                }
                                animate={{
                                  height: "auto",
                                  opacity: 1,
                                }}
                                exit={{
                                  height: 0,
                                  opacity: 0,
                                }}
                                transition={{
                                  duration:
                                    reduceMotion
                                      ? 0
                                      : 0.25,
                                }}
                                className="overflow-hidden"
                              >
                                <div
                                  className="
                                    ml-4 space-y-1
                                    border-l border-border
                                    py-2 pl-3
                                  "
                                >
                                  {item.children?.map(
                                    (child, index) => {
                                      const Icon =
                                        index === 0
                                          ? Monitor
                                          : Smartphone;

                                      return (
                                        <Link
                                          key={child.label}
                                          href={child.href}
                                          onClick={closeMenu}
                                          className="
                                            flex items-center
                                            gap-3 rounded-xl
                                            p-3 text-sm
                                            font-medium
                                            text-body-text
                                            hover:bg-primary-soft
                                            hover:text-primary
                                          "
                                        >
                                          <Icon
                                            size={19}
                                            aria-hidden="true"
                                            className="text-primary"
                                          />

                                          {child.label}
                                        </Link>
                                      );
                                    }
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={closeMenu}
                        className="
                          flex items-center
                          justify-between rounded-xl
                          px-4 py-3.5 text-sm
                          font-semibold text-heading
                          transition-colors
                          hover:bg-primary-soft
                          hover:text-primary
                        "
                      >
                        {item.label}

                        <ArrowRight
                          size={15}
                          aria-hidden="true"
                          className="text-muted"
                        />
                      </Link>
                    );
                  })}
                </div>

                <div
                  className="
                    mt-5 border-t border-border pt-5
                  "
                >
                  <Button
                    href="/#features"
                    fullWidth
                    size="lg"
                    onClick={closeMenu}
                    rightIcon={
                      <ArrowRight
                        size={19}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore Platform
                  </Button>

                  <p
                    className="
                      mt-4 text-center text-xs
                      leading-relaxed text-muted
                    "
                  >
                    One Platform. Smarter Finance.
                  </p>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
