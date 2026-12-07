import type { Metadata } from "next";

import { ProductDetailView } from "@/components/products/ProductDetailPage";
import { getInfoPage, infoPageMetadata } from "@/app/_shared/info-pages";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const route = "/services/secondary-operations" as const;

export const metadata: Metadata = infoPageMetadata(route);

export default function SecondaryOperationsPage() {
  const page = getInfoPage(route);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Businesses", href: "/products" },
    { label: "Injection Moulding", href: "/injection-molding" },
    { label: page.title, href: route },
  ];

  return (
    <>
      <SeoPageScripts
        route={route}
        title={page.title}
        description={page.lede}
        breadcrumbs={breadcrumbItems}
        image={page.heroImage}
      />
      <ProductDetailView
        heroVariant="capability"
        title={page.title}
        image={page.heroImage}
        imageAlt={page.heroImageAlt}
        breadcrumbs={breadcrumbItems}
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
        title: "Secondary Operations",
        text: "Discuss secondary operations and value-added processing with Prem Industries India Limited.",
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
          label: "Quality Assurance",
          href: "/services/quality-testing-and-validation",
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
    </>
  );
}
