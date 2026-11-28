import type { Metadata } from "next";

import { BusinessDetailPage } from "@/components/products/BusinessDetailPage";
import { injectionMoldingMetadata } from "@/lib/pages/injection-molding";
import catalog from "@/lib/content/product-catalog.json";
import { pdfCopy } from "@/lib/pdf-copy";

export const metadata: Metadata = injectionMoldingMetadata;

const product = catalog.products.find(
  (item) => item.slug === "injection-moulding-systems",
);

export default function InjectionMoldingPage() {
  return (
    <BusinessDetailPage
      title={product?.name ?? "Plastic Injection Moulding"}
      image="/injectionmolding/injection.webp"
      imageAlt="Plastic injection moulding production line at Prem Industries India Limited"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Businesses", href: "/products" },
        { label: "Injection Moulding", href: "/injection-molding" },
      ]}
      paragraphs={product?.paragraphs ?? []}
      features={product?.features ?? []}
      cta={{
        title: "Plastic Injection Moulding",
        text:
          "Discuss injection moulding programmes with Prem Industries India Limited.",
        href: "/contact",
        linkLabel: "Contact Us",
      }}
      related={[
        {
          label: "Custom Injection Moulding",
          href: "/injection-molding/custom-injection-moulding",
        },
        {
          label: "Consumer Durable Components",
          href: "/injection-molding/consumer-durable-components",
        },
        {
          label: "Material Handling & Logistics Components",
          href: "/injection-molding/material-handling-logistics",
        },
        {
          label: "Mould Design & Engineering",
          href: "/services/mould-design-and-development",
        },
        {
          label: "Secondary Operations",
          href: "/services/secondary-operations",
        },
        {
          label: "Quality Assurance",
          href: "/services/quality-testing-and-validation",
        },
        {
          label: "OEM / ODM Programs",
          href: "/services/oem-manufacturing",
        },
      ]}
      estimateText={pdfCopy.trading}
    />
  );
}
