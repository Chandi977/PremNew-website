import type { MetadataRoute } from "next";

import { redirectedDestinations } from "@/lib/redirects";
import { siteConfig } from "@/lib/site";
import { sitemapData } from "@/lib/sitemap";
import { originalPages } from "@/lib/content/original-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Array.from(
    new Set([
      ...Object.keys(originalPages).filter(
        (route) =>
          !(sitemapData.excludedRoutes as readonly string[]).includes(route),
      ),
      ...sitemapData.customRoutes.filter(
        (route) => !redirectedDestinations.includes(route as (typeof redirectedDestinations)[number]),
      ),
    ]),
  ).sort();

  return routes.map((route) => {
    const isHome = route === "/";
    const isHub = (sitemapData.hubRoutes as readonly string[]).includes(route);
    const isDetail = sitemapData.detailPrefixes.some((prefix) =>
      route.startsWith(prefix),
    );

    return {
      url: route === "/" ? siteConfig.url : `${siteConfig.url}${route}`,
      changeFrequency: isHome
        ? sitemapData.changeFrequency.home
        : isDetail
          ? sitemapData.changeFrequency.detail
          : sitemapData.changeFrequency.other,
      priority: isHome
        ? sitemapData.priority.home
        : isHub
          ? sitemapData.priority.hub
          : isDetail
            ? sitemapData.priority.detail
            : sitemapData.priority.other,
    };
  });
}
