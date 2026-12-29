
import { ArrowUpRight } from "lucide-react";

import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";

export function Header() {
  return (
    <header
      className="
        glass-header sticky top-0 z-50
        w-full border-b border-border
      "
    >
      <Container
        className="
          flex h-[76px] items-center
          justify-between gap-4
        "
      >
        {/* Brand Identity */}

        <Logo />

        {/* Desktop Navigation */}

        <DesktopNavigation />

        {/* Header Actions */}

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          <ThemeToggle />

          <div className="hidden 2xl:block">
            <Button
              href="/#features"
              size="sm"
              rightIcon={
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                />
              }
            >
              Explore Platform
            </Button>
          </div>

          {/* Responsive Mobile Navigation */}

          <MobileNavigation />

        </div>
      </Container>
    </header>
  );
}
