
import type { Metadata } from "next";

import {
  siteConfig,
  getSiteUrl,
} from "@/constants/site";

interface PageMetadataProps {
  title: string;
  description: string;
  keywords?: string[];
  path?: string;
}

export function createPageMetadata({
  title,
  description,
  keywords = [],
  path = "/",
}: PageMetadataProps): Metadata {
  const siteUrl = getSiteUrl();

  const canonicalUrl = siteUrl
    ? new URL(path, siteUrl)
    : undefined;

  return {
    title,

    description,

    keywords: [
      ...new Set([
        ...siteConfig.keywords,
        ...keywords,
      ]),
    ],

    ...(siteUrl
      ? {
          metadataBase: siteUrl,
        }
      : {}),

    ...(canonicalUrl
      ? {
          alternates: {
            canonical: canonicalUrl,
          },
        }
      : {}),

    openGraph: {
      title: `${title} | New Life`,

      description,

      siteName: siteConfig.name,

      locale: siteConfig.locale,

      type: "website",

      ...(canonicalUrl
        ? {
            url: canonicalUrl,
          }
        : {}),
    },

    twitter: {
      card: "summary",

      title: `${title} | New Life`,

      description,
    },

    robots: {
      index: Boolean(siteUrl),
      follow: Boolean(siteUrl),
    },
  };
}
