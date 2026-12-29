
import {
  LayoutDashboard,
  Users,
  Landmark,
  Receipt,
  BookOpen,
  ChartPie,
  HeartHandshake,
  GraduationCap,
  Award,
  Layers,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navigation = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: Users, label: "Groups" },
  { icon: Landmark, label: "Loans" },
  { icon: Receipt, label: "Transactions" },
  { icon: BookOpen, label: "Ledgers" },
  { icon: ChartPie, label: "Reports" },
];

const modules = [
  { icon: Users, label: "Group Management" },
  { icon: Landmark, label: "Loan Management" },
  { icon: Receipt, label: "Transactions" },
  { icon: BookOpen, label: "Reports & Ledgers" },
];

const services = [
  { icon: HeartHandshake, label: "Donations" },
  { icon: GraduationCap, label: "Scholarships" },
  { icon: Award, label: "Certificates" },
  { icon: ChartPie, label: "Profit Sharing" },
];

interface DashboardPreviewProps {
  className?: string;
}

export function DashboardPreview({
  className,
}: DashboardPreviewProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl",
        "border border-border bg-surface",
        "shadow-2xl",
        className
      )}
    >
      {/* Window Header */}

      <div
        className="
          flex items-center justify-between
          gap-3 border-b border-border
          bg-surface-secondary px-4 py-3
        "
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>

        <span className="text-[10px] font-semibold text-body-text">
          New Life — Web Admin Panel
        </span>

        <Layers
          size={15}
          className="text-primary"
          aria-hidden="true"
        />
      </div>

      <div className="flex min-h-[330px]">

        {/* Dashboard Sidebar */}

        <aside
          className="
            hidden w-[125px] shrink-0
            border-r border-border
            bg-surface-secondary p-3
            sm:block
          "
        >
          <p className="mb-5 text-sm font-bold text-primary">
            New Life
          </p>

          <div className="space-y-2">
            {navigation.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center gap-2",
                    "rounded-lg px-2 py-2.5",
                    "text-[10px] font-medium",
                    index === 0
                      ? "bg-primary-soft text-primary"
                      : "text-body-text"
                  )}
                >
                  <Icon
                    size={13}
                    aria-hidden="true"
                    className="shrink-0"
                  />

                  {item.label}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Dashboard Content */}

        <div className="min-w-0 flex-1 p-4 sm:p-5">

          <p className="text-[10px] font-semibold text-primary">
            FINANCIAL MANAGEMENT
          </p>

          <h3 className="mt-2 text-base font-bold text-heading">
            Management Overview
          </h3>

          <p className="mt-1 text-[10px] text-body-text">
            Centralized financial operations
          </p>

          {/* Financial Modules */}

          <div className="mt-5 grid grid-cols-2 gap-3">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <div
                  key={module.label}
                  className="
                    rounded-xl border border-border
                    bg-surface p-3
                  "
                >
                  <div
                    className="
                      flex h-8 w-8 items-center
                      justify-center rounded-lg
                      bg-primary-soft text-primary
                    "
                  >
                    <Icon
                      size={16}
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    className="
                      mt-3 text-[10px]
                      font-semibold text-heading
                    "
                  >
                    {module.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Additional Capabilities */}

          <div
            className="
              mt-4 rounded-xl border
              border-border bg-surface-secondary p-3
            "
          >
            <p className="text-xs font-bold text-heading">
              Additional Capabilities
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.label}
                    className="
                      flex items-center gap-2
                      rounded-lg bg-surface p-2
                    "
                  >
                    <Icon
                      size={13}
                      className="shrink-0 text-primary"
                      aria-hidden="true"
                    />

                    <span className="text-[10px] text-body-text">
                      {service.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      <figcaption
        className="
          border-t border-border px-4 py-2
          text-center text-[10px] text-body-text
        "
      >
        Illustrative Web Admin Panel
      </figcaption>
    </figure>
  );
}