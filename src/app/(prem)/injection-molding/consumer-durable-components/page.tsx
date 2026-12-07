import type { Metadata } from "next";

import { ProductDetailView } from "@/components/products/ProductDetailPage";
import { infoPageMetadata } from "@/app/_shared/info-pages";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = infoPageMetadata(
  "/injection-molding/consumer-durable-components",
);

const route = "/injection-molding/consumer-durable-components";

export default function ConsumerDurableComponentsPage() {
  return (
    <>
      <SeoPageScripts
        route={route}
        title="Consumer Durable Components | Prem Industries"
        description="Plastic components for home appliances, consumer electronics and durable goods through injection moulding and OEM/ODM programs."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Businesses", href: "/products" },
          { label: "Injection Moulding", href: "/injection-molding" },
          {
            label: "Consumer Durable Components",
            href: "/injection-molding/consumer-durable-components",
          },
        ]}
        image="/Products/Navbar/Industrial Plastic Components Display.png"
      />
      <ProductDetailView
        title="Consumer Durable Components"
        image="/Products/Navbar/Industrial Plastic Components Display.png"
        imageAlt="Consumer durable components at Prem Industries India Limited"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Businesses", href: "/products" },
          { label: "Injection Moulding", href: "/injection-molding" },
          {
            label: "Consumer Durable Components",
            href: "/injection-molding/consumer-durable-components",
          },
        ]}
      paragraphs={[
        "Injection moulded components for consumer durables including home appliances, electronics and durable goods. Products include appliance housings, pallets, bins, totes and custom components.",
        "The machine range spans 160 to 3,000 tons, supporting everything from small precision parts to large appliance housings.",
      ]}
      features={[
        "Appliance housings and enclosures",
        "Consumer electronic components",
        "Pallets, bins and totes",
        "Custom industrial components",
      ]}
      cta={{
        title: "Consumer Durable Components",
        text: "Discuss consumer durable component programmes with Prem Industries India Limited.",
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
    />
    </>
  );
}
