
import {
  Users,
  Landmark,
  Receipt,
  BookOpen,
  ChartPie,
  Award,
  House,
  LayoutGrid,
  UserRound,
} from "lucide-react";

import Image from "next/image";
import { cn } from "@/lib/utils";

const mobileModules = [
  { icon: Users, label: "Groups" },
  { icon: Landmark, label: "Sanga Loans" },
  { icon: Landmark, label: "Bank Loans" },
  { icon: Receipt, label: "Transactions" },
  { icon: BookOpen, label: "Ledgers" },
  { icon: ChartPie, label: "Profit Sharing" },
  { icon: Award, label: "Certificates" },
  { icon: LayoutGrid, label: "More Features" },
];

interface MobilePreviewProps {
  className?: string;
}

export function MobilePreview({
  className,
}: MobilePreviewProps) {
  return (
    <figure
      className={cn(
        "relative w-[190px] overflow-hidden",
        "rounded-[30px] border-[5px]",
        "border-heading bg-surface shadow-2xl",
        className
      )}
    >
      {/* Smartphone Camera */}

      <div
        aria-hidden="true"
        className="
          absolute left-1/2 top-2 z-20
          h-3 w-14 -translate-x-1/2
          rounded-full bg-heading
        "
      />

      {/* Mobile Header */}

      <div className="bg-primary px-3 pb-5 pt-8">

        {/* Official New Life Logo */}

        <div className="flex items-center">
          <div
            className="
              relative h-12 w-14
              shrink-0 overflow-hidden
              rounded-lg bg-white
            "
          >
            <Image
              src="/images/brand/logo.png"
              alt="New Life Logo"
              fill
              unoptimized
              sizes="56px"
              className="object-contain p-1"
            />
          </div>
        </div>

        <p
          className="
            mt-4 text-[10px]
            text-primary-foreground
          "
        >
          Financial Management
        </p>

        <p
          className="
            mt-1 text-sm font-bold
            text-primary-foreground
          "
        >
          Your Group Platform
        </p>

      </div>

      {/* Mobile Content */}

      <div className="p-3">

        <p className="text-xs font-bold text-heading">
          Quick Access
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">

          {mobileModules.map((module) => {
            const Icon = module.icon;

            return (
              <div
                key={module.label}
                className="
                  flex flex-col items-center
                  justify-center gap-2
                  rounded-xl border border-border
                  bg-surface-secondary px-1 py-3
                  text-center
                "
              >
                <Icon
                  size={17}
                  className="text-primary"
                  aria-hidden="true"
                />

                <span
                  className="
                    text-[9px] font-medium
                    leading-tight text-heading
                  "
                >
                  {module.label}
                </span>
              </div>
            );
          })}

        </div>
      </div>

      {/* Illustrative Bottom Navigation */}

      <div
        className="
          flex justify-around
          border-t border-border
          bg-surface px-2 py-3
        "
      >
        {[
          { icon: House, label: "Home" },
          { icon: LayoutGrid, label: "Modules" },
          { icon: UserRound, label: "Profile" },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className={cn(
                "flex flex-col items-center gap-1",
                index === 0
                  ? "text-primary"
                  : "text-body-text"
              )}
            >
              <Icon
                size={15}
                aria-hidden="true"
              />

              <span className="text-[8px]">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile Preview Caption */}

      <figcaption
        className="
          border-t border-border py-2
          text-center text-[8px] text-body-text
        "
      >
        Illustrative Mobile App
      </figcaption>

    </figure>
  );
}
