import type { Metadata } from "next";

import { ProductDetailView } from "@/components/products/ProductDetailPage";
import { infoPageMetadata } from "@/app/_shared/info-pages";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = infoPageMetadata(
  "/injection-molding/custom-injection-moulding",
);

const route = "/injection-molding/custom-injection-moulding";

export default function CustomInjectionMouldingPage() {
  return (
    <>
      <SeoPageScripts
        route={route}
        title="Custom Injection Moulding | Prem Industries"
        description="Custom injection moulding programmes for appliance, consumer durable and industrial applications with mould design, tool engineering and secondary operations support."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Businesses", href: "/products" },
          { label: "Injection Moulding", href: "/injection-molding" },
          {
            label: "Custom Injection Moulding",
            href: "/injection-molding/custom-injection-moulding",
          },
        ]}
        image="/injectionmolding/machine.png"
      />
      <ProductDetailView
        title="Custom Injection Moulding"
        image="/injectionmolding/machine.png"
        imageAlt="Custom injection moulding at Prem Industries India Limited"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Businesses", href: "/products" },
          { label: "Injection Moulding", href: "/injection-molding" },
          {
            label: "Custom Injection Moulding",
            href: "/injection-molding/custom-injection-moulding",
          },
        ]}
      paragraphs={[
        "Prem Industries supports custom injection moulding programmes from concept to production. Our engineering team works with customers to develop moulds that meet dimensional, functional and manufacturability requirements.",
        "The capability covers mould flow analysis, tool design, material selection and design for manufacturability (DFM) support, helping customers optimise part geometry for reliable, repeatable production.",
      ]}
      features={[
        "Concept and part design review",
        "Mould flow analysis and simulation",
        "Tool design and engineering",
        "Prototype development and sampling",
        "Production mould manufacturing",
        "Mould trial and validation",
      ]}
      cta={{
        title: "Custom Injection Moulding",
        text: "Discuss custom injection moulding programmes with Prem Industries India Limited.",
        href: "/contact",
        linkLabel: "Contact Us",
      }}
      relatedHeading="More in Injection Moulding"
      related={[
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
    />
    </>
  );
}
