import type { Metadata } from "next";

import { ProductDetailView } from "@/components/products/ProductDetailPage";
import { infoPageMetadata } from "@/app/_shared/info-pages";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = infoPageMetadata(
  "/injection-molding/material-handling-logistics",
);

const route = "/injection-molding/material-handling-logistics";

export default function MaterialHandlingLogisticsPage() {
  return (
    <>
      <SeoPageScripts
        route={route}
        title="Industrial Totes, Pallets & Material Handling | Prem Industries"
        description="Prem Industries provides industrial material handling solutions including injection moulded totes, pallets, crates and reusable containers. Our material handling products support manufacturing, warehousing and logistics applications with durable, stackable plastic storage bins and transit packaging designed for efficient material handling across industrial supply chains."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Businesses", href: "/products" },
          { label: "Injection Moulding", href: "/injection-molding" },
          {
            label: "Material Handling & Logistics Components",
            href: "/injection-molding/material-handling-logistics",
          },
        ]}
        image="/Products/Navbar/Industrial Plastic Logistics Display.png"
      />
      <ProductDetailView
        title="Material Handling & Logistics Components"
        image="/Products/Navbar/Industrial Plastic Logistics Display.png"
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
      relatedHeading="More in Injection Moulding"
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
    />
    </>
  );
}
