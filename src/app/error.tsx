
"use client";

import {
  AlertTriangle,
  RefreshCw,
  House,
} from "lucide-react";

import {
  Container,
  Button,
} from "@/components/ui";

interface ErrorPageProps {
  error: Error & {
    digest?: string;
  };

  reset: () => void;
}

export default function ErrorPage({
  reset,
}: ErrorPageProps) {
  return (
    <section className="flex min-h-[70vh] items-center bg-background py-20">

      <Container>

        <div className="mx-auto max-w-2xl rounded-[32px] border border-border bg-surface p-8 text-center shadow-card sm:p-12">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-accent/15 text-heading">

            <AlertTriangle
              size={44}
              strokeWidth={1.6}
              aria-hidden="true"
            />

          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-widest text-primary">
            Something went wrong
          </p>

          <h1 className="mt-4 font-heading text-3xl font-extrabold text-heading sm:text-4xl">
            We Encountered an Unexpected Issue.
          </h1>

          <p className="mt-5 text-base leading-8 text-body-text">

            We couldn&apos;t load this page correctly.
            Please try again or return to the New Life
            homepage.

          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

            <Button
              onClick={reset}
              leftIcon={
                <RefreshCw
                  size={19}
                  aria-hidden="true"
                />
              }
            >
              Try Again
            </Button>

            <Button
              href="/"
              variant="secondary"
              leftIcon={
                <House
                  size={19}
                  aria-hidden="true"
                />
              }
            >
              Back to Home
            </Button>

          </div>

        </div>

      </Container>

    </section>
  );
}
