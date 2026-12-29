
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mb-10 sm:mb-14",
        align === "center" && "text-center",
        align === "left" && "text-left",
        align === "right" && "text-right",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 flex items-center gap-3",
            align === "center" && "justify-center",
            align === "right" && "justify-end"
          )}
        >
          <span
            className="h-px w-6 bg-primary"
            aria-hidden="true"
          />

          <span className="eyebrow-text">
            {eyebrow}
          </span>

          <span
            className="h-px w-6 bg-primary"
            aria-hidden="true"
          />
        </div>
      )}

      <h2
        className={cn(
          "section-heading max-w-4xl",
          align === "center" && "mx-auto",
          align === "right" && "ml-auto"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "section-description mt-5",
            align === "center" && "mx-auto",
            align === "right" && "ml-auto"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
