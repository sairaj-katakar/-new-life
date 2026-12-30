
import type { MetadataRoute } from "next";

import {
  getSiteUrl,
  publicRoutes,
} from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  if (!siteUrl) {
    return [];
  }

  return publicRoutes.map((route) => ({
    url: new URL(route, siteUrl).toString(),

    changeFrequency:
      route === "/" ? "weekly" : "monthly",

    priority:
      route === "/"
        ? 1
        : route === "/features"
          ? 0.9
          : 0.8,
  }));
}
