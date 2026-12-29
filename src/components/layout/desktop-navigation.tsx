
"use client";

import { useEffect, useRef, useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ChevronDown,
  Monitor,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import { navigationItems } from "@/constants/navigation";
import { cn } from "@/lib/utils";

export function DesktopNavigation() {
  const pathname = usePathname();

  const [activeHash, setActiveHash] = useState("");
  const [openDropdown, setOpenDropdown] =
    useState<string | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const dropdownButtonRef =
    useRef<HTMLButtonElement>(null);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function updateHash() {
      setActiveHash(window.location.hash);
    }

    updateHash();

    window.addEventListener("hashchange", updateHash);
    window.addEventListener("popstate", updateHash);

    return () => {
      window.removeEventListener("hashchange", updateHash);
      window.removeEventListener("popstate", updateHash);
    };
  }, []);

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && openDropdown) {
        setOpenDropdown(null);
        dropdownButtonRef.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [openDropdown]);

  function isActive(href: string) {
    const [path, hash] = href.split("#");

    if (hash) {
      return (
        pathname === path &&
        activeHash === `#${hash}`
      );
    }

    return pathname === path && !activeHash;
  }

  function handleNavigation(href: string) {
    const hash = href.split("#")[1];

    setActiveHash(hash ? `#${hash}` : "");
    setOpenDropdown(null);
  }

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="hidden items-center gap-1 xl:flex"
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node
          )
        ) {
          setOpenDropdown(null);
        }
      }}
    >
      {navigationItems.map((item) => {
        const hasChildren =
          Boolean(item.children?.length);

        const active = hasChildren
          ? item.children?.some((child) =>
              isActive(child.href)
            )
          : isActive(item.href);

        const isOpen =
          openDropdown === item.label;

        const linkClasses = cn(
          "relative inline-flex items-center gap-1.5",
          "whitespace-nowrap rounded-lg px-3 py-3",
          "text-[13px] font-semibold",
          "transition-colors duration-200",
          "hover:bg-primary-soft hover:text-primary",
          active
            ? "text-primary"
            : "text-body-text"
        );

        if (hasChildren) {
          return (
            <div
              key={item.label}
              className="relative"
            >
              <button
                ref={dropdownButtonRef}
                type="button"
                className={linkClasses}
                aria-expanded={isOpen}
                aria-controls="platform-navigation"
                onClick={() =>
                  setOpenDropdown(
                    isOpen ? null : item.label
                  )
                }
              >
                {item.label}

                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={cn(
                    "transition-transform duration-300",
                    "motion-reduce:transition-none",
                    isOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    id="platform-navigation"
                    initial={
                      reduceMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 10,
                            scale: 0.98,
                          }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: reduceMotion ? 0 : 8,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.2,
                    }}
                    className="
                      absolute left-1/2 top-full
                      z-50 mt-3 w-[340px]
                      -translate-x-1/2
                      rounded-2xl border border-border
                      bg-surface p-3 shadow-xl
                    "
                  >
                    <p
                      className="
                        px-3 pb-3 pt-2 text-[10px]
                        font-bold uppercase
                        tracking-widest text-primary
                      "
                    >
                      Explore Our Platforms
                    </p>

                    {item.children?.map((child, index) => {
                      const Icon =
                        index === 0
                          ? Monitor
                          : Smartphone;

                      return (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() =>
                            handleNavigation(child.href)
                          }
                          className="
                            group flex items-center gap-3
                            rounded-xl p-3
                            transition-colors
                            hover:bg-primary-soft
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
                            <Icon
                              size={22}
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </div>

                          <div className="flex-1">
                            <p
                              className="
                                text-sm font-semibold
                                text-heading
                              "
                            >
                              {child.label}
                            </p>

                            <p
                              className="
                                mt-1 text-xs leading-relaxed
                                text-body-text
                              "
                            >
                              {child.description}
                            </p>
                          </div>

                          <ArrowUpRight
                            size={16}
                            aria-hidden="true"
                            className="
                              shrink-0 text-primary
                              transition-transform
                              group-hover:-translate-y-0.5
                              group-hover:translate-x-0.5
                              motion-reduce:transform-none
                            "
                          />
                        </Link>
                      );
                    })}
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
            className={linkClasses}
            aria-current={
              active
                ? item.href === "/"
                  ? "page"
                  : "location"
                : undefined
            }
            onClick={() =>
              handleNavigation(item.href)
            }
          >
            {item.label}

            {active && (
              <span
                aria-hidden="true"
                className="
                  absolute inset-x-3 bottom-1
                  h-0.5 rounded-full bg-primary
                "
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
