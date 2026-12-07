/**
 * Centralized SEO and schema markup utilities for Prem Industries India Limited.
 *
 * AEO (Answer Engine Optimization) + SEO schema:
 * - Organization / LocalBusiness (site-wide, root layout)
 * - WebSite with search action (site-wide, root layout)
 * - WebPage + BreadcrumbList (per page)
 * - FAQPage (where a page has FAQ content)
 * - Product (product detail pages)
 *
 * All copy is drawn from existing canonical data (pdf-copy, site.ts, navigation).
 * No invented addresses, phone numbers, prices, or testimonials.
 */

import type { Metadata } from "next";

import { siteConfig } from "./site";
import { pdfCopy } from "./pdf-copy";
import { navigation } from "./data";

/* ------------------------------------------------------------------ */
/* Company identity (canonical, from pdf-copy + site.ts)              */
/* ------------------------------------------------------------------ */

export const company = {
  name: pdfCopy.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/title-logo.png`,
  phone: pdfCopy.phone,
  phoneHref: `tel:+918447247227`,
  email: "",
  website: pdfCopy.website,
  established: pdfCopy.established,
  description: pdfCopy.intro,
  disciplines: pdfCopy.disciplines,
  address: {
    "@type": "PostalAddress",
    streetAddress: "C-209, Bulandshahar Road, Industrial Area",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201009",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.6692,
    longitude: 77.4538,
  },
  sameAs: [
    "https://www.linkedin.com/company/prem-industries-india",
    "https://www.facebook.com/premindustriesindia",
    "https://www.instagram.com/prem_industries_india",
  ],
} as const;

/* ------------------------------------------------------------------ */
/| Schema generators                                                  */
/* ------------------------------------------------------------------ */

/** Organization + LocalBusiness schema for the company (site-wide). */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${siteConfig.url}/#organization`,
    name: company.name,
    url: company.url,
    logo: company.logo,
    image: company.logo,
    telephone: company.phone,
    email: company.email,
    address: company.address,
    geo: company.geo,
    foundingDate: company.established,
    description: company.description,
    sameAs: company.sameAs,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: company.phone,
        contactType: "customer service",
        availableLanguage: ["en", "hi"],
        areaServed: "IN",
      },
    ],
    areaServed: ["IN", "Delhi NCR", "Uttar Pradesh"],
    knowsAbout: [
      "industrial manufacturing",
      "packaging solutions",
      "sheet metal fabrication",
      "injection moulding",
      "steel processing",
      "OEM manufacturing",
      "contract manufacturing",
      "corrugated boxes",
      "flexible packaging",
      "press shop services",
    ],
  };
}

/** WebSite schema with site search action (site-wide). */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: company.name,
    description: company.description,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
    inLanguage: "en-IN",
  };
}

/** BreadcrumbList schema for a page. */
export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href.startsWith("http")
        ? item.href
        : `${siteConfig.url}${item.href}`,
    })),
  };
}

/** WebPage schema for an individual page. */
export function webPageSchema({
  route,
  title,
  description,
  breadcrumbs,
  image,
  modifiedTime,
}: {
  route: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href: string }[];
  image?: string;
  modifiedTime?: string;
}) {
  const url = `${siteConfig.url}${route}`;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en-IN",
    isFamilyFriendly: true,
  };

  if (image) {
    schema["primaryImageOfPage"] = {
      "@type": "ImageObject",
      url: image.startsWith("http") ? image : `${siteConfig.url}${image}`,
    };
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    schema["breadcrumb"] = breadcrumbSchema(breadcrumbs);
  }

  if (modifiedTime) {
    schema["dateModified"] = modifiedTime;
  }

  return schema;
}

/** FAQPage schema where a page has FAQ content. */
export function faqSchema({
  title,
  items,
}: {
  title: string;
  items: { question: string; answer: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** Product schema for product detail pages. */
export function productSchema({
  route,
  name,
  description,
  image,
  brand = company.name,
}: {
  route: string;
  name: string;
  description: string;
  image?: string;
  brand?: string;
}) {
  const url = `${siteConfig.url}${route}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name,
    description,
    brand: {
      "@type": "Brand",
      name: brand,
    },
    url,
    manufacturer: { "@id": `${siteConfig.url}/#organization` },
    ...(image && {
      image: image.startsWith("http") ? image : `${siteConfig.url}${image}`,
    }),
    category: "Industrial Manufacturing",
    inLanguage: "en-IN",
  };
}

/* ------------------------------------------------------------------ */
/* SEO keywords by route                                              */
/* ------------------------------------------------------------------ */

/** Default SEO keywords applied to pages that do not define their own. */
export function defaultKeywordsFor(route: string): string[] {
  const base = [
    "Prem Industries India Limited",
    "industrial manufacturing company India",
    "manufacturing company in Ghaziabad",
    "OEM manufacturing India",
    "contract manufacturing India",
    "Prem Industries",
  ];

  const byRoute: Record<string, string[]> = {
    "/": [
      "industrial manufacturing company in India",
      "packaging manufacturer India",
      "sheet metal components India",
      "injection moulding manufacturer India",
      "OEM manufacturing company India",
      "contract manufacturing services India",
      "steel processing company India",
      "Prem Industries India Limited",
    ],
    "/about": [
      "Prem Industries India Limited company profile",
      "About Prem Industries India Limited",
      "manufacturing company history India",
      "Prem Industries established 1966",
      "industrial manufacturing group India",
    ],
    "/about/our-journey": [
      "Prem Industries journey",
      "company history India",
      "manufacturing heritage",
      "Prem Industries timeline",
      "packaging company history",
    ],
    "/about/prem-group": [
      "Prem Industries group companies",
      "One Group Many Capabilities",
      "Prem Industries business divisions",
    ],
    "/products": [
      "products Prem Industries",
      "packaging products India",
      "sheet metal components",
      "injection moulded components",
      "processed steel products",
      "industrial products manufacturer India",
    ],
    "/services": [
      "manufacturing services India",
      "packaging solutions India",
      "OEM manufacturing services",
      "contract manufacturing services",
      "press shop services India",
      "coil slitting services India",
    ],
    "/contact": [
      "Prem Industries contact number",
      "manufacturing enquiries India",
      "Prem Industries Ghaziabad address",
      "B2B manufacturing enquiries India",
    ],
    "/clients": [
      "Prem Industries clients",
      "industrial manufacturing partners India",
      "B2B procurement teams",
      "OEM partners India",
    ],
    "/career": [
      "careers at Prem Industries",
      "Prem Industries jobs India",
      "manufacturing careers Ghaziabad",
      "Prem Industries recruitment",
    ],
    "/infrastructure": [
      "manufacturing infrastructure India",
      "Prem Industries manufacturing units",
      "industrial manufacturing facilities Uttar Pradesh",
      "sheet metal fabrication plant India",
    ],
    "/machinery": [
      "manufacturing machinery India",
      "sheet metal plant machinery",
      "injection moulding machines India",
      "industrial production equipment",
    ],
    "/quality": [
      "quality assurance manufacturing India",
      "ISO 9001 manufacturing India",
      "quality control India",
      "industrial quality compliance",
    ],
    "/research-and-development": [
      "research and development manufacturing India",
      "product engineering India",
      "process optimisation manufacturing",
      "material innovation packaging India",
    ],
    "/sustainability": [
      "sustainable manufacturing India",
      "green manufacturing initiative",
      "eco-friendly packaging India",
      "sustainable industrial manufacturing",
    ],
    "/future-roadmap": [
      "Prem Industries future expansion",
      "manufacturing growth plans India",
      "industrial capacity expansion India",
    ],
    "/injection-molding": [
      "injection moulding manufacturer India",
      "plastic injection moulding India",
      "OEM plastic components manufacturer",
      "injection moulding company Ghaziabad",
    ],
    "/sheet-metal-components": [
      "sheet metal components India",
      "sheet metal fabrication India",
      "precision sheet metal components",
      "press shop services India",
    ],
    "/steel-trading": [
      "steel trading India",
      "steel supplier Delhi NCR",
      "MS angle supplier",
      "structural steel trading",
      "OEM steel supply",
    ],
    "/industries": [
      "industries served Prem Industries",
      "industrial manufacturing sectors India",
      "OEM manufacturing industries",
      "packaging sheet metal steel processing industries",
    ],
    "/case-studies": [
      "Prem Industries case studies",
      "industrial manufacturing case studies India",
      "sheet metal case study",
      "injection moulding case study",
      "packaging case study",
    ],
    "/blogs": [
      "Prem Industries blogs",
      "manufacturing insights India",
      "industrial packaging news India",
      "Prem Industries events",
    ],
    "/turnkey-manufacturing-services": [
      "turnkey manufacturing services India",
      "end-to-end manufacturing India",
      "OEM turnkey manufacturing",
    ],
    "/custom-product-manufacturing-india": [
      "custom product manufacturing India",
      "custom industrial components",
      "OEM custom manufacturing India",
    ],
    "/third-party-manufacturing-india": [
      "third party manufacturing services India",
      "contract manufacturing company India",
      "OEM third party manufacturing",
    ],
    "/oem-manufacturing-india": [
      "OEM manufacturing India",
      "OEM manufacturer India",
      "original equipment manufacturer India",
    ],
    "/packaging": [
      "packaging manufacturer India",
      "corrugated boxes India",
      "flexible packaging India",
      "packaging solutions India",
    ],
    "/press-shop": [
      "press shop services India",
      "sheet metal pressing India",
      "metal stamping services India",
    ],
    "/shearing-machine": [
      "shearing machine India",
      "sheet metal shearing services",
      "metal shearing manufacturer India",
    ],
    "/slitting-machine": [
      "slitting machine India",
      "coil slitting services India",
      "steel slitting manufacturer India",
    ],
    "/ctl-machine": [
      "CTL machine India",
      "cut to length machine India",
      "steel CTL processing India",
    ],
    "/industrial-manufacturing-services": [
      "industrial manufacturing services India",
      "manufacturing services company India",
      "B2B manufacturing services",
    ],
    "/industrial-solutions-india": [
      "industrial solutions India",
      "manufacturing solutions India",
      "industrial supply chain India",
    ],
    "/manufacturing-company-india": [
      "manufacturing company India",
      "industrial manufacturing company India",
      "manufacturing company Ghaziabad",
    ],
    "/contract-manufacturing-india": [
      "contract manufacturing India",
      "contract manufacturing company India",
      "OEM contract manufacturing India",
    ],
    "/404-page": [
      "Prem Industries India Limited",
      "industrial manufacturing India",
    ],
    "/privacy-policy": [
      "Prem Industries privacy policy",
    ],
    "/terms-and-conditions": [
      "Prem Industries terms and conditions",
    ],
  };

  const steelTradingSubRoutes = [
    "/steel-trading/structural-steel",
    "/steel-trading/bars-flats",
    "/steel-trading/plates-sheets",
    "/steel-trading/pipes-hollow-sections",
    "/steel-trading/coils-processed-steel",
    "/steel-trading/steel-trading-businesses",
  ];
  if (steelTradingSubRoutes.includes(route)) {
    return [
      ...byRoute["/steel-trading"],
      "steel products India",
      "processed steel supplier",
    ];
  }

  const servicesSubRoutes = [
    "/services/flexible-film-engineering",
    "/services/carton-design-and-prepress",
    "/services/print-finishing-and-litho-lamination",
    "/services/corrugated-structural-design-and-sampling",
    "/services/mould-design-and-development",
    "/services/secondary-operations",
    "/services/quality-testing-and-validation",
    "/services/oem-manufacturing",
    "/services/press-shop-services",
    "/services/coil-slitting",
  ];
  if (servicesSubRoutes.includes(route)) {
    return [
      ...byRoute["/services"],
      "industrial services India",
      "manufacturing process services",
    ];
  }

  const injectionSubRoutes = [
    "/injection-molding/custom-injection-moulding",
    "/injection-molding/consumer-durable-components",
    "/injection-molding/material-handling-logistics",
  ];
  if (injectionSubRoutes.includes(route)) {
    return [
      ...byRoute["/injection-molding"],
      "custom injection moulding India",
      "plastic components manufacturer",
    ];
  }

  const sheetMetalSubRoutes = [
    "/sheet-metal-components/sheet-metal-fabrication",
  ];
  if (sheetMetalSubRoutes.includes(route)) {
    return [
      ...byRoute["/sheet-metal-components"],
      "sheet metal fabrication services",
      "press shop fabrication India",
    ];
  }

  const blogRoutes = [
    "/blogs/aahar-2026-delhi",
    "/blogs/manufacturing-updates",
  ];
  if (blogRoutes.includes(route)) {
    return [
      ...byRoute["/blogs"],
      "Prem Industries blog",
      "manufacturing news India",
    ];
  }

  const caseStudyRoutes = [
    "/case-studies/sheet-metal-automotive-bracket-line",
    "/case-studies/injection-molding-appliance-housing",
    "/case-studies/coil-processing-fast-turnaround",
  ];
  if (caseStudyRoutes.includes(route)) {
    return [
      ...byRoute["/case-studies"],
      "manufacturing case study India",
    ];
  }

  const redirectRoutes = [
    "/redirects/whatsnew/chimney",
    "/redirects/whatsnew/coolers",
  ];
  if (redirectRoutes.includes(route)) {
    return [
      "Prem Industries",
      "industrial manufacturing India",
    ];
  }

  return byRoute[route] ?? base;
}

/* ------------------------------------------------------------------ */
/* Metadata helper                                                    */
/* ------------------------------------------------------------------ */

/** Build a complete Next.js Metadata object with Open Graph + Twitter. */
export function buildPageMetadata({
  route,
  title,
  description,
  keywords,
  image,
  imageAlt,
  noIndex = false,
}: {
  route: string;
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${siteConfig.url}${route}`;
  const finalKeywords = keywords ?? defaultKeywordsFor(route);

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    keywords: finalKeywords,
    alternates: { canonical: route },
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url,
      ...(image && {
        images: [
          {
            url: image.startsWith("http") ? image : `${siteConfig.url}${image}`,
            alt: imageAlt ?? title,
          },
        ],
      }),
      locale: siteConfig.locale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image && { images: [image] }),
    },
  };
}
