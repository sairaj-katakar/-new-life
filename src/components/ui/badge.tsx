
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "primary" | "accent" | "outline";
  icon?: ReactNode;
  className?: string;
}

const variants = {
  primary: `
    border-primary/20
    bg-primary-soft text-primary
  `,

  accent: `
    border-accent/30
    bg-accent/20 text-heading
  `,

  outline: `
    border-border
    bg-surface text-body-text
  `,
};

export function Badge({
  children,
  variant = "primary",
  icon,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2",
        "rounded-full border px-3.5 py-1.5",
        "text-xs font-semibold leading-normal",
        variants[variant],
        className
      )}
    >
      {icon && (
        <span className="inline-flex shrink-0">
          {icon}
        </span>
      )}

      {children}
    </span>
  );
}
