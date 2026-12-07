// Clients page: curated roster, derived figures and SEO metadata.

import type { Metadata } from "next";

import { pdfCopy } from "@/app/_shared/pdf-copy";
import { siteConfig } from "@/app/_shared/site";
import { siteUiCopy } from "@/app/_shared/site-ui-copy";

export type ClientSegment = {
  id: string;
  title: string;
  description: string;
  clients: string[];
};

export const rosterSource = "https://premindustries.in/clients";

export const featuredClients = [
  {
    name: "Dabur",
    context: "FMCG supply and packaging programs",
    note: "Prem's first client in 1977, with the business relationship continuing today.",
  },
  {
    name: "DS Group",
    context: "High-volume consumer goods programs",
  },
  {
    name: "Amazon",
    context: "Marketplace operations and fulfilment ecosystems",
  },
  {
    name: "Flipkart",
    context: "Retail, platform, and channel programs",
  },
  {
    name: "Haier",
    context: "Appliances and OEM-linked demand",
  },
];

export const clientSegments: ClientSegment[] = [
  {
    id: "fmcg-and-repeat-volume",
    title: "FMCG, food and repeat volume accounts",
    description:
      "Confirmed food, FMCG, and repeat-volume accounts from the public client roster.",
    clients: [
      "Dabur",
      "DS Group",
      "Bikano",
      "Pizza Hut",
      "Pepsi",
      "ITC Limited",
      "Vadilal",
      "Johnson & Johnson",
      "Pan Vilas",
      "Tulsi",
    ],
  },
  {
    id: "retail-and-marketplace",
    title: "Retail, marketplace and channel accounts",
    description:
      "Marketplace, fashion, ecommerce, telecom, and digital-platform accounts from the confirmed roster.",
    clients: [
      "Amazon",
      "Flipkart",
      "Myntra",
      "AJIO",
      "Snapdeal",
      "Paytm",
      "Airtel",
      "Vivo",
    ],
  },
  {
    id: "appliances-and-electronics",
    title: "Appliances, electronics and OEM demand",
    description:
      "Appliance, electronics, lighting, and device accounts from the confirmed client roster.",
    clients: [
      "Haier",
      "Samsung",
      "Panasonic",
      "Philips",
      "Whirlpool",
      "Carrier",
      "Videocon",
      "Onida",
      "Salora",
      "Micromax",
      "Okaya",
      "Standard",
      "Sylvania",
      "Orient Electric",
    ],
  },
  {
    id: "industrial-and-infrastructure",
    title: "Industrial, electrical and infrastructure-linked accounts",
    description:
      "Industrial, electrical, mobility, and infrastructure-linked accounts from the confirmed roster.",
    clients: [
      "Prem Industries",
      "Wipro",
      "Crompton",
      "Havells",
      "Hero Cycles",
      "Hindware",
      "Polycab",
      "Symphony",
    ],
  },
];

export const clientCount = clientSegments.reduce(
  (total, segment) => total + segment.clients.length,
  0,
);

const ui = siteUiCopy.clients;

const firstClientEvent =
  pdfCopy.timeline.find((item) => item.event.includes("Dabur India"))?.event ??
  "";
const firstClientYear = firstClientEvent.match(/\b19\d{2}\b/)?.[0] ?? "";
const sheetMetalDetail =
  pdfCopy.divisions.find((division) => division.id === "unit-4")?.detail ?? "";
const documentedBrands = ["JSW", "POSCO", "AM/NS", "TATA"].filter((brand) =>
  sheetMetalDetail.includes(brand),
);
const manufacturingUnits = pdfCopy.divisions.filter(
  (division) => division.id !== "unit-1",
).length;
const oemStatement = pdfCopy.trading.split(". ").at(-1) ?? pdfCopy.trading;

export const clientsPageData = {
  hero: {
    eyebrow: ui.eyebrow,
    heading: ui.heading,
    lede: `${ui.establishedPrefix} ${pdfCopy.established}, ${pdfCopy.name} ${ui.heroLedeContext} ${firstClientEvent}`,
    action: {
      label: ui.contactCta,
      href: "/contact",
    },
    stats: [
      { value: pdfCopy.established, label: ui.establishedLabel },
      { value: firstClientYear, label: ui.firstClientLabel },
      { value: manufacturingUnits, label: ui.unitsLabel },
    ],
    banner: { src: "/clients/banner.jpg", alt: pdfCopy.name },
    image: { src: "/clients/banner.jpg", alt: pdfCopy.name },
  },
  featured: {
    kicker: ui.featuredKicker,
    heading: ui.featuredHeading,
    description: `${ui.featuredDescription} ${oemStatement}`,
    brands: documentedBrands,
    brandContext: ui.brandContext,
    firstClient: { name: "Dabur India", context: firstClientEvent },
  },
} as const;

const title = "Prem Industries Clients | Industrial Manufacturing Partners";
const description =
  "Prem Industries clients include B2B procurement teams, OEM programs and industrial buyers across packaging, sheet metal, injection moulding and steel processing. Our industrial manufacturing partners trust us for custom component manufacturing, contract manufacturing and scalable production support across Delhi NCR and North India.";
const image = "/clients/banner.jpg";

export const clientsMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  alternates: { canonical: "/clients" },
  keywords: [
    "Prem Industries clients",
    "Industrial manufacturing partners",
    "OEM customers",
    "B2B procurement teams India",
    "Industrial buyers",
    "Custom component manufacturing",
    "Contract manufacturing India",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title,
    description,
    url: "/clients",
    images: [{ url: image, width: 1920, height: 363, alt: title }],
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};
