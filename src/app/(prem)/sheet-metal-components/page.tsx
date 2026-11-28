import type { Metadata } from "next";

import { BusinessDetailPage } from "@/components/products/BusinessDetailPage";
import { sheetMetalMetadata } from "@/lib/pages/sheet-metal";
import catalog from "@/lib/content/product-catalog.json";
import { pdfCopy } from "@/lib/pdf-copy";

export const metadata: Metadata = sheetMetalMetadata;

const product = catalog.products.find(
  (item) => item.slug === "sheet-metal-fabrication",
);

export default function SheetMetalPage() {
  return (
    <BusinessDetailPage
      title={product?.name ?? "Sheet Metal Components"}
      image="/img/products/sheet-press.jpg"
      imageAlt="Sheet metal components manufacturing at Prem Industries India Limited"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Businesses", href: "/products" },
        { label: "Sheet Metal", href: "/sheet-metal-components" },
      ]}
      paragraphs={product?.paragraphs ?? []}
      features={product?.features ?? []}
      cta={{
        title: "Sheet Metal Components",
        text:
          "Discuss sheet metal fabrication programmes with Prem Industries India Limited.",
        href: "/contact",
        linkLabel: "Contact Us",
      }}
      related={[
        {
          label: "Sheet Metal Components",
          href: "/sheet-metal-components",
        },
        {
          label: "Sheet Metal Fabrication",
          href: "/sheet-metal-components/sheet-metal-fabrication",
        },
        {
          label: "Press Shop Services",
          href: "/services/press-shop-services",
        },
        {
          label: "Coil Slitting, CTL & Shearing",
          href: "/services/coil-slitting",
        },
      ]}
      estimateText={pdfCopy.trading}
    />
  );
}
