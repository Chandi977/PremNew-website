import type { Metadata } from "next";

import { ProductDetailView } from "@/components/products/ProductDetailPage";
import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";

const route = "/services/quality-testing-and-validation" as const;

export const metadata: Metadata = infoPageMetadata(route);

export default function QualityAssurancePage() {
  const page = getInfoPage(route);

  return (
    <ProductDetailView
      heroVariant="capability"
      title={page.title}
      image={page.heroImage}
      imageAlt={page.heroImageAlt}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Businesses", href: "/products" },
        { label: "Injection Moulding", href: "/injection-molding" },
        { label: page.title, href: route },
      ]}
      paragraphs={[
        page.lede,
        ...page.sections
          .filter((section) => section.kind === "prose")
          .flatMap((section) => (section as { paragraphs: string[] }).paragraphs),
      ]}
      features={page.sections
        .filter((section) => section.kind === "list")
        .flatMap((section) =>
          (section as { items: { label: string }[] }).items.map((item) => item.label),
        )}
      cta={{
        title: "Quality Assurance",
        text: "Discuss quality systems and validation with Prem Industries India Limited.",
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
          label: "Mould Design & Engineering",
          href: "/services/mould-design-and-development",
        },
        {
          label: "Secondary Operations",
          href: "/services/secondary-operations",
        },
        {
          label: "OEM / ODM Programs",
          href: "/services/oem-manufacturing",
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
    />
  );
}
