
import type { Metadata } from "next";

import { inter, jakarta } from "@/lib/fonts";

import { ThemeProvider } from
  "@/components/providers/theme-provider";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default:
      "New Life | Group Financial Management Platform",

    template: "%s | New Life",
  },

  description:
    "New Life is a centralized group financial management platform designed to simplify Sanga Loans, Bank Loans, financial transactions, reports, ledgers, donations, scholarships, certificates and profit sharing.",

  applicationName: "New Life",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body
        className={`
          ${inter.variable}
          ${jakarta.variable}
          antialiased
        `}
      >
        <ThemeProvider>

          {/* Accessibility Skip Link */}

          <a
            href="#main-content"
            className="
              sr-only z-[100]
              rounded-lg bg-primary
              px-5 py-3
              font-semibold
              text-primary-foreground
              focus:not-sr-only
              focus:fixed
              focus:left-4 focus:top-4
            "
          >
            Skip to main content
          </a>

          {/* Global Website Layout */}

          <div className="flex min-h-screen flex-col">

            <Header />

            <main
              id="main-content"
              className="flex-1"
              tabIndex={-1}
            >
              {children}
            </main>

            <Footer />

          </div>

        </ThemeProvider>
      </body>
    </html>
  );
}
