import type { Metadata } from "next";

import { BusinessDetailPage } from "@/components/products/BusinessDetailPage";
import { infoPageMetadata } from "@/lib/info-pages";
import { pdfCopy } from "@/lib/pdf-copy";

export const metadata: Metadata = infoPageMetadata(
  "/injection-molding/material-handling-logistics",
);

export default function MaterialHandlingLogisticsPage() {
  return (
    <BusinessDetailPage
      title="Material Handling & Logistics Components"
      image="/injectionmolding/machine.png"
      imageAlt="Material handling components at Prem Industries India Limited"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Businesses", href: "/products" },
        { label: "Injection Moulding", href: "/injection-molding" },
        {
          label: "Material Handling & Logistics Components",
          href: "/injection-molding/material-handling-logistics",
        },
      ]}
      paragraphs={[
        "Prem Industries produces injection moulded material handling and logistics components including pallets, bins, totes and custom containers for supply chain and warehousing applications.",
        "Components are designed for durability, stackability and efficient material handling across industrial and logistics sectors, supporting reusable industrial containers, plastic storage bins and heavy-duty plastic bins for manufacturing and distribution.",
      ]}
      features={[
        "Industrial plastic pallets",
        "Plastic totes manufacturer India",
        "Reusable industrial containers",
        "Plastic storage bins",
        "Industrial plastic crates",
        "Warehouse plastic pallets",
        "Material handling containers",
        "Reusable transit packaging",
        "Industrial logistics containers",
        "Heavy-duty plastic bins",
      ]}
      cta={{
        title: "Material Handling & Logistics Components",
        text: "Discuss material handling and logistics components with Prem Industries India Limited.",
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
