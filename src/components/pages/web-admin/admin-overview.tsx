
import {
  Monitor,
  Users,
  Layers,
  Landmark,
  CheckCircle2,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Badge,
} from "@/components/ui";

import {
  Reveal,
  Counter,
  Stagger,
  StaggerItem,
} from "@/components/animations";

import { AdminShowcase } from "@/components/ui/admin-showcase";

import { adminHighlights } from "@/data/web-admin-page";

export function AdminOverview() {
  return (
    <section
      id="admin-overview"
      className="section-padding scroll-mt-28 bg-background"
    >
      <Container>

        <SectionHeading
          eyebrow="WEB ADMIN EXPERIENCE"
          title="Your Centralized Financial Workspace."
          description="Explore the New Life administration experience through an interactive conceptual dashboard."
        />

        {/* Interactive Dashboard */}

        <Reveal>

          <div className="min-w-0 rounded-[32px] border border-border bg-surface-secondary p-3 shadow-card sm:p-6 lg:p-8">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Monitor size={24} />
                </div>

                <div>
                  <h3 className="font-heading font-bold text-heading">
                    New Life Web Admin
                  </h3>

                  <p className="mt-1 text-xs text-body-text">
                    Interactive platform demonstration
                  </p>
                </div>

              </div>

              <Badge variant="outline">
                Conceptual Preview
              </Badge>

            </div>

            <AdminShowcase />

            <p className="mt-5 text-center text-xs leading-6 text-body-text">
              This illustration demonstrates platform
              capabilities. It does not contain live
              financial or customer information.
            </p>

          </div>

        </Reveal>

        {/* Platform Capacity */}

        <Stagger className="mt-8 grid gap-5 sm:grid-cols-3">

          <StaggerItem>

            <div className="h-full rounded-3xl border border-border bg-surface p-6 text-center shadow-card">

              <Users
                size={30}
                className="mx-auto text-primary"
                aria-hidden="true"
              />

              <div className="mt-4 font-heading text-4xl font-extrabold text-primary sm:text-5xl">
                <Counter value={1000} suffix="+" />
              </div>

              <h3 className="mt-3 font-bold text-heading">
                Group Capacity
              </h3>

              <p className="mt-2 text-sm text-body-text">
                Designed platform capacity
              </p>

            </div>

          </StaggerItem>

          <StaggerItem>

            <div className="h-full rounded-3xl border border-border bg-surface p-6 text-center shadow-card">

              <Layers
                size={30}
                className="mx-auto text-primary"
                aria-hidden="true"
              />

              <div className="mt-4 font-heading text-4xl font-extrabold text-primary sm:text-5xl">
                08
              </div>

              <h3 className="mt-3 font-bold text-heading">
                Management Modules
              </h3>

              <p className="mt-2 text-sm text-body-text">
                Core administrative capabilities
              </p>

            </div>

          </StaggerItem>

          <StaggerItem>

            <div className="h-full rounded-3xl border border-border bg-surface p-6 text-center shadow-card">

              <Landmark
                size={30}
                className="mx-auto text-primary"
                aria-hidden="true"
              />

              <div className="mt-4 font-heading text-4xl font-extrabold text-primary sm:text-5xl">
                02
              </div>

              <h3 className="mt-3 font-bold text-heading">
                Loan Types
              </h3>

              <p className="mt-2 text-sm text-body-text">
                Sanga Loans and Bank Loans
              </p>

            </div>

          </StaggerItem>

        </Stagger>

        {/* Administration Highlights */}

        <Reveal className="mt-14 sm:mt-20">

          <div className="grid items-center gap-8 rounded-[32px] border border-border bg-surface p-6 sm:p-10 lg:grid-cols-2">

            <div>

              <Badge>ADMINISTRATION SIMPLIFIED</Badge>

              <h2 className="mt-5 font-heading text-3xl font-extrabold text-heading sm:text-4xl">
                Everything in One
                <span className="gradient-text mt-2 block">
                  Centralized Workspace.
                </span>
              </h2>

              <p className="mt-5 text-base leading-8 text-body-text">
                The New Life Web Admin Panel brings
                essential group administration and
                financial management activities
                together within one connected ecosystem.
              </p>

            </div>

            <ul className="grid gap-3">

              {adminHighlights.map((highlight) => (

                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-xl border border-border bg-background p-4"
                >

                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  <span className="text-sm font-medium leading-6 text-heading">
                    {highlight}
                  </span>

                </li>

              ))}

            </ul>

          </div>

        </Reveal>

      </Container>
    </section>
  );
}
