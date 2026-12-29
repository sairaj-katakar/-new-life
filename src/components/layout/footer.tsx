
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  Layers,
  Monitor,
  Smartphone,
  Users,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BackToTop } from "@/components/ui/back-to-top";

import { footerGroups } from "@/constants/footer";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer
      className="
        relative border-t border-border
        bg-surface-secondary
      "
    >
      <Container>

        {/* Footer Call To Action */}

        <div
          className="
            relative overflow-hidden
            rounded-3xl border border-border
            bg-surface p-7 shadow-card
            sm:p-10 lg:p-12
            mt-10 sm:mt-14
          "
        >
          {/* Decorative Background */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-24 -top-24
              h-72 w-72 rounded-full
              bg-primary/10 blur-3xl
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -bottom-32 left-1/3
              h-64 w-64 rounded-full
              bg-accent/10 blur-3xl
            "
          />

          <div
            className="
              relative z-10 flex flex-col
              gap-7 lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >
            <div className="max-w-2xl">

              <Badge
                icon={
                  <Layers
                    size={15}
                    aria-hidden="true"
                  />
                }
              >
                One Centralized Platform
              </Badge>

              <h2
                className="
                  mt-5 font-heading
                  text-2xl font-bold
                  leading-tight tracking-tight
                  text-heading
                  sm:text-3xl lg:text-4xl
                "
              >
                Empowering Groups.

                <span className="block text-primary">
                  Simplifying Finance.
                </span>
              </h2>

              <p
                className="
                  mt-4 max-w-xl
                  text-sm leading-relaxed
                  text-body-text sm:text-base
                "
              >
                Discover a unified digital platform
                designed to simplify group financial
                management and administration.
              </p>

            </div>

            <div className="shrink-0">

              <Button
                href="/#features"
                size="lg"
                rightIcon={
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                  />
                }
              >
                Explore Platform
              </Button>

            </div>
          </div>
        </div>

        {/* Main Footer Content */}

        <div
          className="
            grid grid-cols-1 gap-10
            py-12 sm:grid-cols-2
            sm:py-16
            lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.1fr]
            lg:gap-8
          "
        >
          {/* Brand Information */}

          <div>

            <Logo />

            <p
              className="
                mt-6 max-w-sm
                text-sm leading-7
                text-body-text
              "
            >
              New Life is a centralized group
              financial management platform designed
              to simplify group administration,
              loans, financial transactions,
              reports, ledgers and profit sharing.
            </p>

            <div className="mt-6 space-y-3">

              <div
                className="
                  flex items-center gap-3
                  text-sm text-body-text
                "
              >
                <div
                  className="
                    flex h-9 w-9 shrink-0
                    items-center justify-center
                    rounded-lg bg-primary-soft
                    text-primary
                  "
                >
                  <Monitor
                    size={18}
                    aria-hidden="true"
                  />
                </div>

                Web Admin Panel
              </div>

              <div
                className="
                  flex items-center gap-3
                  text-sm text-body-text
                "
              >
                <div
                  className="
                    flex h-9 w-9 shrink-0
                    items-center justify-center
                    rounded-lg bg-primary-soft
                    text-primary
                  "
                >
                  <Smartphone
                    size={18}
                    aria-hidden="true"
                  />
                </div>

                Mobile Application
              </div>

            </div>
          </div>

          {/* Footer Navigation Groups */}

          {footerGroups.map((group) => (
            <nav
              key={group.title}
              aria-label={`Footer ${group.title}`}
            >
              <h3
                className="
                  font-heading text-base
                  font-bold text-heading
                "
              >
                {group.title}
              </h3>

              <div
                aria-hidden="true"
                className="
                  mt-3 h-0.5 w-9
                  rounded-full bg-primary
                "
              />

              <ul className="mt-6 space-y-3.5">

                {group.links.map((link) => (
                  <li key={link.label}>

                    <Link
                      href={link.href}
                      className="
                        group inline-flex
                        items-center gap-2
                        text-sm text-body-text
                        transition-colors
                        duration-200
                        hover:text-primary
                      "
                    >
                      <ArrowRight
                        size={13}
                        aria-hidden="true"
                        className="
                          shrink-0 text-primary
                          transition-transform
                          duration-300
                          group-hover:translate-x-1
                          motion-reduce:transform-none
                        "
                      />

                      {link.label}

                    </Link>

                  </li>
                ))}

              </ul>
            </nav>
          ))}

        </div>

        {/* Platform Capacity Bar */}

        <div
          className="
            flex flex-col gap-5
            border-y border-border
            py-6 sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div className="flex items-center gap-4">

            <div
              className="
                flex h-12 w-12 shrink-0
                items-center justify-center
                rounded-xl bg-primary-soft
                text-primary
              "
            >
              <Users
                size={25}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>

            <div>

              <p
                className="
                  font-heading text-lg
                  font-bold text-primary
                "
              >
                1,000+ Groups
              </p>

              <p
                className="
                  mt-1 text-xs text-body-text
                "
              >
                Designed platform capacity
              </p>

            </div>
          </div>

          <div
            className="
              flex flex-wrap items-center
              gap-3
            "
          >
            <Badge
              variant="outline"
              icon={
                <Monitor
                  size={15}
                  aria-hidden="true"
                />
              }
            >
              Web Platform
            </Badge>

            <Badge
              variant="outline"
              icon={
                <Smartphone
                  size={15}
                  aria-hidden="true"
                />
              }
            >
              Mobile Platform
            </Badge>

          </div>
        </div>

        {/* Bottom Footer Bar */}

        <div
          className="
            flex flex-col gap-5 py-6
            sm:flex-row sm:items-center
            sm:justify-between
          "
        >
          <div>

            <p className="text-sm text-body-text">
              © {currentYear} New Life.
              All rights reserved.
            </p>

            <Link
            href="/privacy-policy"
            className="
                inline-flex items-center gap-2
                rounded-md text-sm font-medium
                text-body-text
                transition-colors duration-300
                hover:text-primary
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-ring
            "
            >
            Privacy Policy
            </Link>

            <p className="mt-1 text-xs text-muted">
              Group Financial Management Platform
            </p>

          </div>

          <div
            className="
              flex items-center
              justify-between gap-4
              sm:justify-end
            "
          >
            <span
              className="
                text-xs font-medium
                text-body-text
              "
            >
              Back to top
            </span>

            <BackToTop />

          </div>
        </div>

      </Container>
    </footer>
  );
}
