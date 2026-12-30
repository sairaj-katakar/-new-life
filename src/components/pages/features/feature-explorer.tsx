
"use client";

import { useMemo, useState } from "react";

import {
  Search,
  X,
  LayoutGrid,
  ChevronDown,
  CheckCircle2,
  SearchX,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Container,
  SectionHeading,
  Badge,
} from "@/components/ui";

import {
  featureCategories,
  featureDetails,
  type FeatureCategory,
} from "@/data/feature-details";

import { cn } from "@/lib/utils";

export function FeatureExplorer() {
  const [category, setCategory] =
    useState<FeatureCategory>("All Features");

  const [search, setSearch] = useState("");

  const [expandedId, setExpandedId] =
    useState<string | null>(null);

  const reduceMotion = useReducedMotion();

  // Filter features by category and search text.

  const filteredFeatures = useMemo(() => {
    const query = search.trim().toLowerCase();

    return featureDetails.filter((feature) => {
      const matchesCategory =
        category === "All Features" ||
        feature.category === category;

      const searchableText = [
        feature.title,
        feature.category,
        feature.description,
        ...feature.capabilities,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        searchableText.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  function resetFilters() {
    setCategory("All Features");
    setSearch("");
    setExpandedId(null);
  }

  return (
    <section
      id="feature-explorer"
      className="section-padding scroll-mt-24 border-y border-border bg-surface-secondary"
    >

      <Container>

        <SectionHeading
          eyebrow="EXPLORE FEATURES"
          title="Everything Your Groups Need."
          description="Discover the financial and administrative capabilities available within the New Life ecosystem."
        />

        {/* Search and category filters */}

        <div className="mb-8 rounded-3xl border border-border bg-surface p-4 shadow-card sm:p-6">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            {/* Search field */}

            <div className="relative w-full lg:max-w-sm">

              <Search
                size={20}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body-text"
                aria-hidden="true"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setExpandedId(null);
                }}
                placeholder="Search features..."
                aria-label="Search platform features"
                className="h-12 w-full rounded-xl border border-border bg-background pl-12 pr-12 text-sm text-heading outline-none transition-colors placeholder:text-body-text focus:border-primary focus:ring-2 focus:ring-primary/20"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-body-text transition-colors hover:bg-primary-soft hover:text-primary"
                >
                  <X size={17} />
                </button>
              )}

            </div>

            {/* Category filters */}

            <div
              role="group"
              aria-label="Feature categories"
              className="flex flex-wrap gap-2"
            >

              {featureCategories.map((item) => {

                const isActive = category === item;

                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setCategory(item);
                      setExpandedId(null);
                    }}
                    className={cn(
                      "inline-flex min-h-10 items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-body-text hover:border-primary hover:text-primary"
                    )}
                  >

                    {item === "All Features" && (
                      <LayoutGrid size={15} />
                    )}

                    {item}

                  </button>
                );
              })}

            </div>

          </div>

          {/* Results information */}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">

            <p
              aria-live="polite"
              className="text-sm text-body-text"
            >
              Showing{" "}
              <span className="font-bold text-primary">
                {filteredFeatures.length}
              </span>{" "}
              of {featureDetails.length} features
            </p>

            {(category !== "All Features" || search) && (

              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Reset Filters
              </button>

            )}

          </div>

        </div>

        {/* Animated feature cards */}

        <motion.div
          layout={!reduceMotion}
          className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >

          <AnimatePresence mode="popLayout">

            {filteredFeatures.map((feature) => {

              const Icon = feature.icon;

              const isExpanded =
                expandedId === feature.id;

              return (
                <motion.article
                  key={feature.id}
                  layout={!reduceMotion}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 15 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    scale: reduceMotion ? 1 : 0.96,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                  }}
                  className="group overflow-hidden rounded-3xl border border-border bg-surface shadow-card transition-colors duration-300 hover:border-primary/40"
                >

                  <div className="p-6 sm:p-7">

                    {/* Feature icon and category */}

                    <div className="flex flex-wrap items-center justify-between gap-3">

                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">

                        <Icon
                          size={28}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </div>

                      <Badge variant="outline">
                        {feature.category}
                      </Badge>

                    </div>

                    <h3 className="mt-6 font-heading text-xl font-bold text-heading">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-body-text">
                      {feature.description}
                    </p>

                    {/* Expand details button */}

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`details-${feature.id}`}
                      onClick={() =>
                        setExpandedId(
                          isExpanded
                            ? null
                            : feature.id
                        )
                      }
                      className="mt-6 flex w-full items-center justify-between gap-3 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary-soft"
                    >

                      {isExpanded
                        ? "Hide Details"
                        : "View Capabilities"}

                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={cn(
                          "transition-transform duration-300 motion-reduce:transition-none",
                          isExpanded && "rotate-180"
                        )}
                      />

                    </button>

                    {/* Expandable capabilities */}

                    <div id={`details-${feature.id}`}>

                      <AnimatePresence initial={false}>

                        {isExpanded && (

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
                              duration: reduceMotion
                                ? 0
                                : 0.3,
                            }}
                            className="overflow-hidden"
                          >

                            <ul className="mt-5 space-y-3 border-t border-border pt-5">

                              {feature.capabilities.map(
                                (capability) => (

                                  <li
                                    key={capability}
                                    className="flex items-start gap-3"
                                  >

                                    <CheckCircle2
                                      size={18}
                                      className="mt-0.5 shrink-0 text-primary"
                                      aria-hidden="true"
                                    />

                                    <span className="text-sm leading-6 text-body-text">
                                      {capability}
                                    </span>

                                  </li>

                                )
                              )}

                            </ul>

                          </motion.div>

                        )}

                      </AnimatePresence>

                    </div>

                  </div>

                </motion.article>
              );
            })}

          </AnimatePresence>

        </motion.div>

        {/* Empty state */}

        {filteredFeatures.length === 0 && (

          <div className="rounded-3xl border border-dashed border-border bg-surface px-6 py-16 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-soft text-primary">

              <SearchX size={38} />

            </div>

            <h3 className="mt-6 font-heading text-2xl font-bold text-heading">
              No Features Found
            </h3>

            <p className="mt-3 text-sm text-body-text">
              Try a different search term or category.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Show All Features
            </button>

          </div>

        )}

      </Container>

    </section>
  );
}
