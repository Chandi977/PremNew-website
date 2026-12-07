// Sitemap inputs and ranking rules. The route logic stays in app/sitemap.ts.

import { infoPageRoutes } from "@/app/_shared/info-pages";

export const sitemapData = {
  excludedRoutes: ["/404-page"],
  customRoutes: [
    "/injection-molding",
    "/sheet-metal-components",
    ...infoPageRoutes,
    "/research-and-development",
  ],
  hubRoutes: ["/products", "/infrastructure"],
  detailPrefixes: ["/products/", "/blogs/", "/case-studies/"],
  changeFrequency: {
    home: "weekly",
    detail: "monthly",
    other: "yearly",
  },
  priority: {
    home: 1,
    hub: 0.9,
    detail: 0.7,
    other: 0.8,
  },
} as const;
