
"use client";

import {
  useId,
  useMemo,
  useState,
} from "react";

import {
  Search,
  SearchX,
  Plus,
  Minus,
  X,
  RotateCcw,
  CircleHelp,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  faqs,
  faqCategories,
  type FAQFilter,
} from "@/data/faqs";

import { cn } from "@/lib/utils";

interface FAQAccordionProps {
  className?: string;
}

export function FAQAccordion({
  className,
}: FAQAccordionProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const [activeCategory, setActiveCategory] =
    useState<FAQFilter>("All");

  const [openId, setOpenId] =
    useState<string | null>(faqs[0]?.id ?? null);

  const instanceId = useId();

  const reduceMotion = useReducedMotion();

  // Filter questions by category and search query.

  const filteredFAQs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return faqs.filter((faq) => {
      const matchesCategory =
        activeCategory === "All" ||
        faq.category === activeCategory;

      const matchesSearch =
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  // Reset all search and category filters.

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setOpenId(faqs[0]?.id ?? null);
  };

  const hasFilters =
    searchQuery.trim() !== "" ||
    activeCategory !== "All";

  return (
    <div className={cn("min-w-0", className)}>

      {/* Search and Category Filters */}

      <div
        className="
          rounded-3xl border border-border
          bg-surface p-5 shadow-card
          sm:p-7
        "
      >

        {/* Search Input */}

        <label
          htmlFor={`${instanceId}-search`}
          className="mb-3 block text-sm font-semibold text-heading"
        >
          Search Frequently Asked Questions
        </label>

        <div
          className="
            relative flex items-center
            rounded-2xl border border-border
            bg-surface-secondary
            transition-colors duration-300
            focus-within:border-primary
            focus-within:ring-2
            focus-within:ring-primary/20
          "
        >

          <Search
            size={21}
            strokeWidth={1.8}
            className="
              pointer-events-none absolute
              left-4 text-primary
            "
            aria-hidden="true"
          />

          <input
            id={`${instanceId}-search`}
            type="search"
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
            placeholder="Search loans, groups, reports..."
            autoComplete="off"
            className="
              min-h-14 w-full min-w-0
              appearance-none rounded-2xl
              bg-transparent py-4 pl-12 pr-12
              text-sm text-heading outline-none
              placeholder:text-body-text
              [&::-webkit-search-cancel-button]:appearance-none
            "
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="
                absolute right-3 flex
                h-9 w-9 items-center
                justify-center rounded-xl
                text-body-text
                transition-colors
                hover:bg-primary-soft
                hover:text-primary
                focus-visible:outline-2
                focus-visible:outline-ring
              "
            >
              <X
                size={19}
                aria-hidden="true"
              />
            </button>
          )}

        </div>

        {/* Category Filters */}

        <div
          role="group"
          aria-label="Filter frequently asked questions"
          className="mt-5 flex flex-wrap gap-2"
        >

          {faqCategories.map((category) => {
            const isActive =
              activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  setActiveCategory(category)
                }
                className={cn(
                  "min-h-10 rounded-full border",
                  "px-4 py-2.5 text-xs font-semibold",
                  "transition-colors duration-300",
                  "focus-visible:outline-2",
                  "focus-visible:outline-offset-2",
                  "focus-visible:outline-ring",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-body-text hover:border-primary hover:text-primary"
                )}
              >
                {category}
              </button>
            );
          })}

        </div>

        {/* Search Result Information */}

        <div
          className="
            mt-5 flex flex-wrap
            items-center justify-between
            gap-3 border-t border-border pt-5
          "
        >

          <p
            aria-live="polite"
            aria-atomic="true"
            className="text-xs font-medium text-body-text"
          >
            Showing{" "}
            <span className="font-bold text-primary">
              {filteredFAQs.length}
            </span>
            {" "}of {faqs.length} questions
          </p>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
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
              <RotateCcw
                size={14}
                aria-hidden="true"
              />

              Reset Filters
            </button>
          )}

        </div>

      </div>

      {/* FAQ Results */}

      <div className="mt-6 space-y-3">

        {filteredFAQs.length > 0 ? (

          filteredFAQs.map((faq) => {
            const isOpen = openId === faq.id;

            const questionId =
              `${instanceId}-${faq.id}-question`;

            const answerId =
              `${instanceId}-${faq.id}-answer`;

            return (
              <article
                key={faq.id}
                className={cn(
                  "overflow-hidden rounded-2xl",
                  "border bg-surface",
                  "transition-colors duration-300",
                  isOpen
                    ? "border-primary/50 shadow-card"
                    : "border-border hover:border-primary/40"
                )}
              >

                {/* Accordion Question */}

                <h3>

                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenId(
                        isOpen ? null : faq.id
                      )
                    }
                    className="
                      group flex w-full
                      items-center gap-4
                      rounded-2xl p-4 text-left
                      sm:p-6
                      focus-visible:outline-2
                      focus-visible:-outline-offset-2
                      focus-visible:outline-ring
                    "
                  >

                    {/* Question Icon */}

                    <span
                      className={cn(
                        "hidden h-10 w-10 shrink-0",
                        "items-center justify-center",
                        "rounded-xl sm:flex",
                        "transition-colors duration-300",
                        isOpen
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary-soft text-primary"
                      )}
                    >
                      <CircleHelp
                        size={20}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>

                    {/* Question Text */}

                    <span className="min-w-0 flex-1">

                      <span
                        className="
                          mb-1 block text-[10px]
                          font-bold uppercase
                          tracking-wider text-primary
                        "
                      >
                        {faq.category}
                      </span>

                      <span
                        className={cn(
                          "block text-sm font-semibold",
                          "leading-relaxed sm:text-base",
                          "transition-colors duration-300",
                          isOpen
                            ? "text-primary"
                            : "text-heading group-hover:text-primary"
                        )}
                      >
                        {faq.question}
                      </span>

                    </span>

                    {/* Expand and Collapse Icon */}

                    <motion.span
                      initial={false}
                      animate={{
                        rotate: reduceMotion
                          ? 0
                          : isOpen ? 180 : 0,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.25,
                      }}
                      className={cn(
                        "flex h-9 w-9 shrink-0",
                        "items-center justify-center",
                        "rounded-xl border",
                        isOpen
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-surface-secondary text-primary"
                      )}
                    >
                      {isOpen ? (
                        <Minus
                          size={18}
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          size={18}
                          aria-hidden="true"
                        />
                      )}
                    </motion.span>

                  </button>

                </h3>

                {/* Animated Accordion Answer */}

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                >

                  <AnimatePresence initial={false}>

                    {isOpen && (
                      <motion.div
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
                          duration: reduceMotion ? 0 : 0.3,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >

                        <div
                          className="
                            mx-4 border-t border-border
                            pb-5 pt-4 sm:mx-6
                            sm:pb-6 sm:pl-14
                          "
                        >
                          <p
                            className="
                              text-sm leading-8
                              text-body-text
                              sm:text-base
                            "
                          >
                            {faq.answer}
                          </p>
                        </div>

                      </motion.div>
                    )}

                  </AnimatePresence>

                </div>

              </article>
            );
          })

        ) : (

          /* Empty Search Results */

          <div
            className="
              rounded-3xl border border-dashed
              border-border bg-surface
              px-6 py-14 text-center
            "
          >

            <div
              className="
                mx-auto flex h-16 w-16
                items-center justify-center
                rounded-2xl bg-primary-soft
                text-primary
              "
            >
              <SearchX
                size={32}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </div>

            <h3
              className="
                mt-5 font-heading text-xl
                font-bold text-heading
              "
            >
              No Questions Found
            </h3>

            <p
              className="
                mx-auto mt-3 max-w-sm
                text-sm leading-7
                text-body-text
              "
            >
              Try a different keyword or select
              another category to find the
              information you are looking for.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="
                mt-6 inline-flex min-h-11
                items-center justify-center
                gap-2 rounded-xl bg-primary
                px-5 py-3 text-sm font-semibold
                text-primary-foreground
                transition-colors
                hover:bg-primary-hover
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-ring
              "
            >
              <RotateCcw
                size={17}
                aria-hidden="true"
              />

              Clear All Filters
            </button>

          </div>

        )}

      </div>

    </div>
  );
}
