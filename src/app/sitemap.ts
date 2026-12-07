import type { MetadataRoute } from "next";

import { redirectedDestinations } from "@/app/_shared/redirects";
import { siteConfig } from "@/app/_shared/site";
import { sitemapData } from "@/app/_shared/sitemap";
import catalog from "@/app/_shared/content/product-catalog.json";

const industifyRoutes = [
  "/",
  "/about",
  "/about/our-journey",
  "/about/prem-group",
  "/blogs",
  "/blogs/aahar-2026-delhi",
  "/blogs/manufacturing-updates",
  "/career",
  "/case-studies",
  "/case-studies/coil-processing-fast-turnaround",
  "/case-studies/injection-molding-appliance-housing",
  "/case-studies/sheet-metal-automotive-bracket-line",
  "/clients",
  "/contact",
  "/contract-manufacturing-india",
  "/ctl-machine",
  "/custom-product-manufacturing-india",
  "/industrial-manufacturing-services",
  "/industrial-solutions-india",
  "/manufacturing-company-india",
  "/oem-manufacturing-india",
  "/packaging",
  "/press-shop",
  "/privacy-policy",
  "/products",
  "/services",
  "/shearing-machine",
  "/sheet-metal-fabrication",
  "/slitting-machine",
  "/terms-and-conditions",
  "/third-party-manufacturing-india",
  "/turnkey-manufacturing-services",
] as const;

const productRoutes = catalog.products.map(
  (product) => `/products/${product.slug}`,
);

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Array.from(
    new Set([
      ...industifyRoutes.filter(
        (route) =>
          !(sitemapData.excludedRoutes as readonly string[]).includes(route),
      ),
      ...productRoutes,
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
