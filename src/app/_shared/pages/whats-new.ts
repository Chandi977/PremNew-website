// What's New alias pages: metadata and destination routes for the legacy
// announcement URLs.

import { pdfCopy } from "@/app/_shared/pdf-copy";

const coolersDescription =
  pdfCopy.trading.split(". ").at(-1) ?? pdfCopy.trading;

export const whatsNewAliases = {
  chimney: {
    metadata: {
      canonicalPath: "/redirects/whatsnew/chimney",
      title:
        "Now Entering Chimney and ODM Segment | Prem Industries India Limited",
      description: "Innovation-led chimney solutions built for modern kitchens.",
      ogDescription: "Now Entering Chimney and ODM Segment",
      image: "/whatsnew/chimneys/1.jpeg",
    },
    productRoute: "/products/chimney-odm",
  },
  coolers: {
    metadata: {
      canonicalPath: "/redirects/whatsnew/coolers",
      title: "What's New at Prem? | Prem Industries India Limited",
      description: coolersDescription,
      ogDescription: coolersDescription,
      image: "/whatsnew/1.png",
    },
    productRoute: "/products",
  },
} as const;
