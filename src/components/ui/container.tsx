
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type ContainerProps = ComponentPropsWithoutRef<"div">;

export function Container({
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("site-container", className)}
      {...props}
    >
      {children}
    </div>
  );
}
