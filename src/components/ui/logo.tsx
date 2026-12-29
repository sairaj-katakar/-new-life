
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({
  className,
  showTagline = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="New Life homepage"
      className={cn(
        "group inline-flex shrink-0 items-center gap-3",
        className
      )}
    >
      {/* Official New Life Logo */}

      <div
        className="
          relative h-12 w-36
          transition-transform duration-300
          group-hover:scale-105
          motion-reduce:transform-none
          sm:h-14 sm:w-44
        "
      >
        <Image
          src="/images/brand/logo.png"
          alt="New Life Logo"
          fill
          priority
          unoptimized
          sizes="(max-width: 640px) 144px, 176px"
          className="object-contain object-left"
        />
      </div>

      {showTagline && (
        <span
          className="
            hidden text-xs font-medium
            text-primary sm:block
          "
        >
          Smarter Finance
        </span>
      )}
    </Link>
  );
}
