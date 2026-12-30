import Link from "next/link";
import { House, ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm">

        <li>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-body-text transition-colors hover:text-primary"
          >
            <House size={16} aria-hidden="true" />
            Home
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li
              key={`${item.label}-${index}`}
              className="flex items-center gap-2"
            >
              <ChevronRight
                size={15}
                className="text-body-text"
                aria-hidden="true"
              />

              {isLast ? (
                <span
                  aria-current="page"
                  className="font-semibold text-primary"
                >
                  {item.label}
                </span>
              ) : item.href ? (
                <Link
                  href={item.href}
                  className="text-body-text hover:text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-body-text">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}

      </ol>
    </nav>
  );
}