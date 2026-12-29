
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { InteractiveCard } from
  "@/components/animations/interactive-card";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  href?: string;
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  href,
  className,
}: FeatureCardProps) {
  return (
    <InteractiveCard
      className={cn(
        "p-6 sm:p-8",
        className
      )}
    >
      <article className="flex h-full flex-col">

        <div
          className="
            mb-6 flex h-14 w-14
            items-center justify-center
            rounded-2xl bg-primary-soft
            text-primary
            transition-colors duration-300
            group-hover:bg-primary
            group-hover:text-primary-foreground
          "
          aria-hidden="true"
        >
          {icon}
        </div>

        <h3
          className="
            font-heading text-xl font-bold
            text-heading
          "
        >
          {title}
        </h3>

        <p
          className="
            mt-3 flex-1 text-sm
            leading-relaxed text-body-text
          "
        >
          {description}
        </p>

        {href && (
          <Link
            href={href}
            aria-label={`Learn more about ${title}`}
            className="
              mt-6 inline-flex w-fit
              items-center gap-2
              text-sm font-semibold text-primary
              transition-colors
              hover:text-primary-hover
            "
          >
            Learn More

            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="
                transition-transform duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
                motion-reduce:transform-none
              "
            />
          </Link>
        )}

      </article>
    </InteractiveCard>
  );
}
