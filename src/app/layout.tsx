
import type { Metadata } from "next";

import { inter, jakarta } from "@/lib/fonts";

import {
  ThemeProvider,
} from "@/components/providers/theme-provider";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import {
  siteConfig,
  getSiteUrl,
} from "@/constants/site";

import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl
    ? {
        metadataBase: siteUrl,
      }
    : {}),

  title: {
    default: siteConfig.title,
    template: "%s | New Life",
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,

  keywords: [...siteConfig.keywords],

  authors: [
    {
      name: "New Life",
    },
  ],

  creator: "New Life",

  publisher: "New Life",

  category: "Financial Management",

  icons: {
    icon: "/images/brand/logo.png",
    apple: "/images/brand/logo.png",
  },

  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",

    ...(siteUrl
      ? {
          url: siteUrl,
        }
      : {}),
  },

  twitter: {
    card: "summary",
    title: siteConfig.title,
    description: siteConfig.description,
  },

  robots: {
    index: Boolean(siteUrl),
    follow: Boolean(siteUrl),
  },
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
        className={`${inter.variable} ${jakarta.variable} antialiased`}
      >

        <ThemeProvider>

          {/* Accessibility Skip Link */}

          <a
            href="#main-content"
            className="sr-only z-[100] rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to main content
          </a>

          <div className="flex min-h-screen flex-col">

            {/* Global Header */}

            <Header />

            {/* Page Content */}

            <main
              id="main-content"
              className="flex-1"
              tabIndex={-1}
            >
              {children}
            </main>

            {/* Global Footer */}

            <Footer />

          </div>

        </ThemeProvider>

      </body>

    </html>
  );
}
