// Locations page: hero, footprint figures, unit imagery and section copy.

import { pdfCopy } from "@/app/_shared/pdf-copy";
import { siteUiCopy } from "@/app/_shared/site-ui-copy";

const unitImages: Record<string, { src: string; alt: string }> = {
  "Unit 1 - Corporate Office": {
    src: "/unit/Unit1.png",
    alt: "Prem Industries Unit 1 corporate office in Ghaziabad",
  },
  "Unit 2": {
    src: "/unit/Unit-2.jpg.jpeg",
    alt: "Prem Industries Unit 2 facility in Ghaziabad",
  },
  "Unit 3": {
    src: "/unit/Unit3.png",
    alt: "Prem Industries Unit 3 facility in Greater Noida",
  },
  "Unit 4": {
    src: "/unit/Unit4.png",
    alt: "Prem Industries Unit 4 facility in Dadri",
  },
};

const warehouseCount =
  pdfCopy.infrastructure.match(/\d+(?=\s+warehousing locations)/)?.[0] ?? "";
const manufacturingUnits =
  pdfCopy.infrastructure.match(/three specialised manufacturing units/)?.[0] ??
  "three specialised manufacturing units";

export function mapsHref(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

function unitNumber(name: string, index: number) {
  const match = name.match(/Unit\s*(\d+)/i);
  return (match?.[1] ?? String(index + 1)).padStart(2, "0");
}

export const locationsPageData = {
  hero: {
    image: {
      src: "/sheetmetal/infrastructure/bg.jpg",
      alt: siteUiCopy.home.deliveryImageAlt,
    },
    lede: `Four documented locations in Uttar Pradesh, including ${manufacturingUnits}.`,
    action: { label: "View our units", href: "#units" },
  },
  intro: {
    heading: "A manufacturing footprint built for scale",
    copy: pdfCopy.about[3],
    statsAriaLabel: "Company footprint",
    stats: [
      {
        value: pdfCopy.established,
        label: siteUiCopy.home.establishedLabel,
      },
      {
        value: siteUiCopy.home.footprintValue,
        label: siteUiCopy.home.footprintLabel,
      },
      ...(warehouseCount
        ? [{ value: warehouseCount, label: "Warehousing locations" }]
        : []),
    ],
  },
  units: {
    heading: "Our units",
    description:
      "Four documented addresses across Uttar Pradesh, from the corporate office to manufacturing facilities.",
    mapLabel: "Open in maps",
    items: pdfCopy.units.map((unit, index) => ({
      ...unit,
      image: unitImages[unit.name],
      number: unitNumber(unit.name, index),
    })),
  },
  context: {
    heading: "Sheet metal manufacturing in Dadri",
    copy: pdfCopy.sheetMetalGreenfield,
    link: { label: "See our infrastructure", href: "/infrastructure" },
  },
} as const;
