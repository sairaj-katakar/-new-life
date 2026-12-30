
import {
  Network,
  MonitorSmartphone,
  Layers,
  CheckCircle2,
} from "lucide-react";

import { Container, Badge } from "@/components/ui";

import {
  Reveal,
  Counter,
} from "@/components/animations";

import { GroupNetwork } from "@/components/ui/group-network";

const highlights = [
  "Centralized management of multiple groups",
  "Connected web and mobile platforms",
  "Comprehensive financial management capabilities",
  "Designed to support 1,000+ groups",
];

export function AboutIntro() {
  return (
    <section className="section-padding bg-background">
      <Container>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Introduction Content */}

          <Reveal direction="right">

            <Badge>WHO WE ARE</Badge>

            <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-4xl lg:text-5xl">
              One Platform.
              <span className="gradient-text mt-2 block">
                Multiple Possibilities.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-body-text">
              New Life is a centralized group financial
              management platform designed to simplify
              the administration and financial activities
              of multiple groups.
            </p>

            <p className="mt-4 text-base leading-8 text-body-text">
              Through its Web Admin Panel and Mobile
              Application, New Life brings loan management,
              financial transactions, reports, ledgers,
              donations, scholarships, certificates and
              profit-sharing activities into one connected
              digital ecosystem.
            </p>

            <ul className="mt-7 space-y-4">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  <span className="text-sm font-medium leading-6 text-heading sm:text-base">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>

          </Reveal>

          {/* Interactive Group Network */}

          <Reveal direction="left">

            <div className="relative min-w-0 rounded-[32px] border border-border bg-surface p-4 shadow-card sm:p-6">

              <div className="mb-5 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Network size={23} />
                </div>

                <div>
                  <h3 className="font-heading font-bold text-heading">
                    Connected Ecosystem
                  </h3>

                  <p className="mt-1 text-xs text-body-text">
                    Centralized group management
                  </p>
                </div>

              </div>

              <GroupNetwork />

            </div>

          </Reveal>

        </div>

        {/* Platform Capacity Banner */}

        <Reveal className="mt-14 sm:mt-20">

          <div className="relative isolate overflow-hidden rounded-[32px] bg-linear-to-br from-[#064E3B] via-[#047857] to-[#0F766E] px-6 py-10 text-white sm:px-10 sm:py-12">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border border-white/20"
            />

            <div className="grid gap-8 sm:grid-cols-3">

              <div className="text-center">

                <Network
                  size={30}
                  className="mx-auto text-emerald-100"
                />

                <div className="mt-4 font-heading text-4xl font-extrabold text-[#F4D58D] sm:text-5xl">
                  <Counter value={1000} suffix="+" />
                </div>

                <h3 className="mt-3 font-semibold text-white">
                  Group Capacity
                </h3>

                <p className="mt-2 text-sm text-emerald-100">
                  Designed platform capacity
                </p>

              </div>

              <div className="border-white/20 text-center sm:border-l">

                <MonitorSmartphone
                  size={30}
                  className="mx-auto text-emerald-100"
                />

                <div className="mt-4 font-heading text-4xl font-extrabold text-[#F4D58D] sm:text-5xl">
                  02
                </div>

                <h3 className="mt-3 font-semibold text-white">
                  Connected Platforms
                </h3>

                <p className="mt-2 text-sm text-emerald-100">
                  Web and mobile experience
                </p>

              </div>

              <div className="border-white/20 text-center sm:border-l">

                <Layers
                  size={30}
                  className="mx-auto text-emerald-100"
                />

                <div className="mt-4 font-heading text-4xl font-extrabold text-[#F4D58D] sm:text-5xl">
                  01
                </div>

                <h3 className="mt-3 font-semibold text-white">
                  Unified Ecosystem
                </h3>

                <p className="mt-2 text-sm text-emerald-100">
                  Centralized financial management
                </p>

              </div>

            </div>

          </div>

        </Reveal>

      </Container>
    </section>
  );
}
