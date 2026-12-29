
import Link from "next/link";

import type {
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "ghost";

type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

type NativeButtonProps = BaseButtonProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof BaseButtonProps
  > & {
    href?: never;
  };

type LinkButtonProps = BaseButtonProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof BaseButtonProps | "href"
  > & {
    href: string;
  };

type ButtonProps =
  | NativeButtonProps
  | LinkButtonProps;

const variants: Record<ButtonVariant, string> = {
  primary: `
    border-transparent
    bg-primary text-primary-foreground
    hover:bg-primary-hover
    hover:shadow-card
  `,

  secondary: `
    border-primary bg-transparent text-primary
    hover:bg-primary-soft
  `,

  accent: `
    border-transparent
    bg-accent text-accent-foreground
    hover:brightness-105
    hover:shadow-card
  `,

  ghost: `
    border-transparent bg-transparent text-heading
    hover:bg-primary-soft hover:text-primary
  `,
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-12 px-6 py-3 text-sm",
  lg: "min-h-14 px-8 py-4 text-base",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    leftIcon,
    rightIcon,
    fullWidth = false,
    ...rest
  } = props;

  const classes = cn(
    "group inline-flex items-center justify-center gap-2.5",
    "rounded-button border font-semibold leading-normal",
    "transition-all duration-300",
    "hover:-translate-y-0.5 active:translate-y-0",
    "focus-visible:outline-2",
    "focus-visible:outline-offset-4",
    "focus-visible:outline-ring",
    "motion-reduce:transform-none",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className
  );

  const content = (
    <>
      {leftIcon && (
        <span className="inline-flex shrink-0">
          {leftIcon}
        </span>
      )}

      <span>{children}</span>

      {rightIcon && (
        <span
          className="
            inline-flex shrink-0
            transition-transform duration-300
            group-hover:translate-x-1
            motion-reduce:transform-none
          "
        >
          {rightIcon}
        </span>
      )}
    </>
  );

  if ("href" in rest && typeof rest.href === "string") {
    const {
      href,
      target,
      rel,
      ...linkProps
    } = rest as LinkButtonProps;

    const isExternal =
      /^(https?:\/\/|\/\/|mailto:|tel:)/i.test(href);

    const safeRel =
      target === "_blank"
        ? rel || "noopener noreferrer"
        : rel;

    if (isExternal) {
      return (
        <a
          {...linkProps}
          href={href}
          target={target}
          rel={safeRel}
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        {...linkProps}
        href={href}
        target={target}
        rel={safeRel}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  const {
    type = "button",
    ...buttonProps
  } = rest as NativeButtonProps;

  return (
    <button
      {...buttonProps}
      type={type}
      className={classes}
    >
      {content}
    </button>
  );
}
