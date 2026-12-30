
import {
  HandCoins,
  Landmark,
  CheckCircle2,
  Monitor,
  Smartphone,
} from "lucide-react";

import {
  Container,
  SectionHeading,
} from "@/components/ui";

import {
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/animations";

const loanModules = [
  {
    title: "Sanga Loans",
    icon: HandCoins,
    description:
      "Manage Sanga Loan issuance and related financial activities through a connected digital platform.",
    features: [
      "Sanga Loan issuance management",
      "Loan information organization",
      "Loan-related financial records",
      "Centralized administration",
    ],
  },
  {
    title: "Bank Loans",
    icon: Landmark,
    description:
      "Organize Bank Loan information and manage associated financial activities within the New Life ecosystem.",
    features: [
      "Bank Loan issuance management",
      "Bank Loan information",
      "Financial record organization",
      "Connected platform accessibility",
    ],
  },
];

export function LoanManagement() {
  return (
    <section className="section-padding bg-background">
      <Container>

        <SectionHeading
          eyebrow="LOAN MANAGEMENT"
          title="Two Loan Types. One Connected Ecosystem."
          description="Manage Sanga Loans and Bank Loans through the New Life Web Admin Panel and Mobile Application."
        />

        <div className="relative isolate overflow-hidden rounded-[32px] bg-linear-to-br from-[#064E3B] via-[#047857] to-[#0F766E] p-5 text-white sm:p-8 lg:p-12">

          {/* Decorative background */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-white/20"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl"
          />

          <Stagger className="grid gap-6 lg:grid-cols-2">

            {loanModules.map((loan, index) => {
              const Icon = loan.icon;

              return (
                <StaggerItem
                  key={loan.title}
                  className="h-full"
                >

                  <article className="group h-full rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-white/15 sm:p-8">

                    <div className="flex items-center justify-between">

                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4A853] text-[#102B25] transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none">

                        <Icon
                          size={32}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </div>

                      <span className="font-heading text-5xl font-extrabold text-white/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                    <h3 className="mt-7 font-heading text-3xl font-extrabold text-white">
                      {loan.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-emerald-50 sm:text-base">
                      {loan.description}
                    </p>

                    <ul className="mt-7 space-y-4">

                      {loan.features.map((feature) => (

                        <li
                          key={feature}
                          className="flex items-start gap-3"
                        >

                          <CheckCircle2
                            size={20}
                            className="mt-0.5 shrink-0 text-[#F4D58D]"
                            aria-hidden="true"
                          />

                          <span className="text-sm leading-6 text-white">
                            {feature}
                          </span>

                        </li>

                      ))}

                    </ul>

                    <div className="mt-8 flex flex-wrap gap-3 border-t border-white/20 pt-6">

                      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white">
                        <Monitor size={15} />
                        Web Admin
                      </span>

                      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white">
                        <Smartphone size={15} />
                        Mobile App
                      </span>

                    </div>

                  </article>

                </StaggerItem>
              );
            })}

          </Stagger>

          <Reveal className="mt-8 text-center">

            <p className="mx-auto max-w-3xl text-sm leading-7 text-emerald-100">
              Both loan management capabilities are designed
              to operate within the connected New Life
              financial management ecosystem.
            </p>

          </Reveal>

        </div>

      </Container>
    </section>
  );
}
