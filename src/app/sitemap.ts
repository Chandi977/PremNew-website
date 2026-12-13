import type { MetadataRoute } from "next";

const sitemapData = {
  excludedRoutes: ["/404-page"],
  customRoutes: ["/injection-molding", "/sheet-metal-components", "/quality", "/sustainability", "/about/growth-and-investment", "/infrastructure", "/machinery", "/steel-trading", "/research-and-development"],
  hubRoutes: ["/products", "/infrastructure"],
  detailPrefixes: ["/products/", "/blogs/", "/case-studies/"],
  changeFrequency: { home: "weekly", detail: "monthly", other: "yearly" },
  priority: { home: 1, hub: 0.9, detail: 0.7, other: 0.8 },
} as const;

const industifyRoutes = [
  "/",
  "/about",
  "/about/our-journey",
  "/about/prem-group",
  "/blogs",
  "/blogs/aahar-2026-delhi",
  "/blogs/manufacturing-updates",
  "/blogs/child-resistant-pouches",
  "/blogs/food-packaging-manufacturer",
  "/blogs/rigid-boxes-luxury",
  "/blogs/rollabel-solutions",
  "/blogs/retort-packaging",
  "/blogs/2-ply-corrugated-mailer",
  "/blogs/peel-and-seal-bags",
  "/blogs/void-tape-tampering",
  "/blogs/corrugated-structural-protection",
  "/blogs/paper-mailer-sustainability",
  "/blogs/security-bags-logistics",
  "/blogs/cushion-bubble-mailers",
  "/blogs/injection-moulding-oem",
  "/blogs/aahar-hospitality-showcase",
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
  "/leadership",
  "/leadership/vishal-goel",
  "/leadership/alok-goel",
  "/leadership/atul-nayar",
  "/leadership/harendra-pratap-singh",
  "/leadership/shri-prakash-singh",
  "/leadership/kapil-kushwaha",
  "/leadership/vishesh-bansal",
  "/leadership/anil-kumar-singh",
  "/oem-manufacturing-india",
  "/packaging",
  "/press-shop",
  "/privacy-policy",
  "/products",
  "/shearing-machine",
  "/sheet-metal-fabrication",
  "/slitting-machine",
  "/terms-and-conditions",
  "/third-party-manufacturing-india",
  "/turnkey-manufacturing-services",
] as const;

const productRoutes = [
  "/products/2-ply-corrugated-mailer-bags",
  "/products/attached-lid-tote-bins",
  "/products/chimney-odm",
  "/products/colour-coated-steel-ppgi-ppgl",
  "/products/consumer-durables-components",
  "/products/cooler-components",
  "/products/corrugated-boxes",
  "/products/custom-moulded-components",
  "/products/ecommerce-logistics-components",
  "/products/flexible-laminates-pouches",
  "/products/galvalume-stainless-steel",
  "/products/industrial-plastic-crates",
  "/products/industrial-plastic-pallets",
  "/products/injection-moulding-systems",
  "/products/modular-part-bins",
  "/products/offset-printed-cartons-folding-cartons",
  "/products/packaging-solutions",
  "/products/packpro-tapes",
  "/products/paper-mailer-bags",
  "/products/precision-plastic-spools",
  "/products/retort-packaging",
  "/products/rigid-boxes",
  "/products/rollabel-labels",
  "/products/sheet-metal-fabrication",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Array.from(
    new Set([
      ...industifyRoutes.filter(
        (route) =>
          !(sitemapData.excludedRoutes as readonly string[]).includes(route),
      ),
      ...productRoutes,
      ...sitemapData.customRoutes,
    ]),
  ).sort();

  return routes.map((route) => {
    const isHome = route === "/";
    const isHub = (sitemapData.hubRoutes as readonly string[]).includes(route);
    const isDetail = sitemapData.detailPrefixes.some((prefix) =>
      route.startsWith(prefix),
    );

    return {
      url: route === "/" ? "https://premindustries.in" : `https://premindustries.in${route}`,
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
